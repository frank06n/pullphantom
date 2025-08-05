import { StatusBar } from "expo-status-bar";
import { ActivityIndicator, Image, KeyboardAvoidingView, ScrollView, TextInput, Touchable, TouchableOpacity, View } from "react-native";
import Text from "../components/Text";
import { ArrowLeft, EllipsisVertical, Paperclip, SendHorizontal, SquarePen } from "lucide-react-native";
import Constants from "expo-constants";
import { Colors } from "../utils/constants";
import { useEffect, useRef, useState } from "react";
import { fetchChatPage } from "../utils/api";

type HeaderDetails = {
    from: string;
    to: string;
    name: string;
    status?: string;//not using
    message?: string;//not using
}

type Message = {
    id: string;
    message: string;
    sender: {
        user_id: string;
        self: boolean;
        image: string;
        is_kyc_verified: boolean;
    }
    time: string;
}

function formatDate(date: Date): string {
    const day = date.getDate();
    const month = date.toLocaleString('en-US', { month: 'short' }).toUpperCase(); // 'Jan' -> 'JAN'
    const year = date.getFullYear();
    return `${day} ${month}, ${year}`;
}

function ChatMessage({ message }: { message: Message }) {
    return <View style={{
        flexDirection: 'row',
        justifyContent: message.sender.self ? 'flex-end' : 'flex-start',
        paddingHorizontal: 16,
        gap: 8,
    }}>
        {!message.sender.self && <Image
            source={{ uri: message.sender.image }}
            style={{
                width: 24,
                height: 24,
                borderRadius: 12
            }}
        />}
        <View style={[
            {
                backgroundColor: message.sender.self ? Colors.accent : Colors.light,
                paddingHorizontal: 12,
                paddingVertical: 10,
                elevation: 3,
                borderRadius: 12,
                borderTopLeftRadius: 0,
                maxWidth: '85%',
            },
            message.sender.self ? {
                backgroundColor: Colors.accent,
                borderBottomRightRadius: 0
            } : {
                backgroundColor: Colors.light,
                borderTopLeftRadius: 0,
            }
        ]}>
            <Text style={{ color: message.sender.self ? Colors.light : Colors.textSecondary, fontSize: 13 }}>
                {message.message.replace(/<br>/g, '\n')}
            </Text>
        </View>
    </View>;
}

function DateSeparatorItem({ date }: { date?: Date }) {
    const formattedDate = formatDate(date ?? new Date());
    return <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        paddingTop: 8
    }}>
        <View style={{
            flex: 1,
            height: 1,
            backgroundColor: Colors.textLight,
            marginHorizontal: 12,
        }} />
        <Text style={{
            color: Colors.textLight
        }}>{formattedDate}</Text>
        <View style={{
            flex: 1,
            height: 1,
            backgroundColor: Colors.textLight,
            marginHorizontal: 12,
        }} />
    </View>;
}

export default function Chat() {
    const [loading, setLoading] = useState(false);
    const [currentPage, setCurrentPage] = useState(0);
    const [headerDetails, setHeaderDetails] = useState<HeaderDetails>({
        from: 'IGI Airport, T3',
        to: 'Sector 28',
        name: 'Trip 1',
    });
    const [messages, setMessages] = useState<Message[]>([]);
    const scrollViewRef = useRef<ScrollView>(null);

    const handleScroll = async (event: any) => {
        const offsetY = event.nativeEvent.contentOffset.y;

        if (offsetY <= 0 && !loading) {
            setLoading(true);

            const nativeEvent = event.nativeEvent;
            const contentHeightBefore = nativeEvent.contentSize.height;

            const newPage = currentPage + 1;
            console.log('loading... new page: ', newPage);
            const olderMessages = (await fetchChatPage(newPage)).chats;

            setCurrentPage(newPage);
            setMessages([...messages, ...olderMessages]);

            // Wait for the next render
            setTimeout(() => {
                const contentHeightAfter = nativeEvent.contentSize.height;
                const addedHeight = contentHeightAfter - contentHeightBefore;

                scrollViewRef.current?.scrollTo({ y: addedHeight, animated: false });

                setLoading(false);
            }, 0);
        }
    };

    useEffect(() => {
        fetchChatPage(currentPage).then((response) => {
            setMessages(response.chats);
            setHeaderDetails({
                from: response.from,
                to: response.to,
                name: response.name
            });
        });
    }, []);

    useEffect(() => {
        if (currentPage === 0 && scrollViewRef.current) {
            scrollViewRef.current.scrollToEnd({ animated: false });   
        }
    }, [messages]);


    return (
        <View style={{
            backgroundColor: Colors.background,
            flex: 1,
            paddingTop: Constants.statusBarHeight,
        }}>
            <View style={{
                padding: 16,
                gap: 16,
                borderBottomWidth: 0.5,
                borderColor: Colors.textLight,
            }}>
                <View style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 16,
                }}>
                    <TouchableOpacity>
                        <ArrowLeft color={Colors.textPrimary} size={24} />
                    </TouchableOpacity>
                    <Text style={{
                        flex: 1,
                        fontSize: 24,
                        color: Colors.textPrimary
                    }} _fontWeight="700">
                        {headerDetails.name}
                    </Text>
                    <TouchableOpacity>
                        <SquarePen color={Colors.textPrimary} size={24} />
                    </TouchableOpacity>
                </View>
                <View style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 16,
                }}>
                    <Image source={{ uri: 'https://picsum.photos/300' }}
                        style={{
                            width: 48,
                            height: 48,
                            borderRadius: 24
                        }}/>
                    <View style={{ flex: 1 }}>
                        <Text style={{
                            fontSize: 18,
                            color: Colors.textSecondary
                        }}>
                            {"From "}
                            <Text _fontWeight="600" style={{ color: Colors.textPrimary }}>{headerDetails.from}</Text>
                        </Text>
                        <Text style={{
                            fontSize: 18,
                            color: Colors.textSecondary
                        }}>
                            {"To "}
                            <Text _fontWeight="600" style={{ color: Colors.textPrimary }}>{headerDetails.to}</Text>
                        </Text>
                    </View>
                    <TouchableOpacity>
                        <EllipsisVertical color={Colors.textPrimary} size={24} />
                    </TouchableOpacity>
                </View>
            </View>
            <ScrollView
                style={{ flex: 1 }}
                contentContainerStyle={{
                    gap: 20,
                    flexDirection: 'column-reverse',
                    flexGrow: 1,
                    paddingVertical: 12,
                }}
                onScroll={handleScroll}
                scrollEventThrottle={16}
                ref={scrollViewRef}>
                {messages.map(message => <ChatMessage key={message.id} message={message} />)}
                <DateSeparatorItem />
                {loading && (
                    <View style={{ padding: 0, alignItems: 'center' }}>
                        <ActivityIndicator color={Colors.textPrimary} />
                    </View>
                )}
            </ScrollView>
            <KeyboardAvoidingView style={{
                padding: 16,
                paddingTop: 4,
            }}
                behavior="padding">
                <View style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 16,
                    backgroundColor: Colors.light,
                    paddingHorizontal: 12,
                    marginBottom: 8,
                    borderRadius: 8,
                    elevation: 1,
                }}>
                    <TextInput style={{
                        color: Colors.textPrimary,
                        flex: 1,
                    }}
                        placeholderTextColor={Colors.textLight}
                        placeholder="Reply to @Rohit Yadav"
                    />
                    <TouchableOpacity>
                        <Paperclip color={Colors.textPrimary} size={20} />
                    </TouchableOpacity>
                    <TouchableOpacity>
                        <SendHorizontal color={Colors.textPrimary} size={20} />
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
            <StatusBar style="dark" translucent />
        </View>
    );
}