import { StatusBar } from "expo-status-bar";
import { ActivityIndicator, Image, Keyboard, KeyboardAvoidingView, ScrollView, TextInput, Touchable, TouchableOpacity, View } from "react-native";
import Text from "../components/Text";
import { ArrowLeft, Camera, Check, EllipsisVertical, FileDown, MessageSquareX, Paperclip, Phone, SendHorizontal, SquarePen, Users, Video } from "lucide-react-native";
import { Colors } from "../utils/constants";
import { useEffect, useRef, useState } from "react";
import { fetchChatPage } from "../utils/api";
import { SafeAreaView } from "react-native-safe-area-context";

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

function generateRandomId(length: number = 10): string {
    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    return Array.from({ length }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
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
        {!message.sender.self && message.sender.is_kyc_verified && <View
            style={{
                position: 'absolute',
                top: 15,
                left: 30,
                borderRadius: 12,
                padding: 1,
                backgroundColor: Colors.accent,
            }}>
            <Check
                color={Colors.light}
                size={8}
            />
        </View>}
        <View style={[
            {
                backgroundColor: message.sender.self ? Colors.accent : Colors.light,
                paddingHorizontal: 12,
                paddingVertical: 10,
                elevation: 3,
                borderRadius: 12,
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

function Header({ headerDetails }: { headerDetails: HeaderDetails }) {
    const [dropdownOpen, setDropdownOpen] = useState(false);
    return <View style={{
        padding: 16,
        paddingTop: 8,
        gap: 16,
        borderBottomWidth: 1,
        borderColor: Colors.lightSeparator,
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
                }} />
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
            <TouchableOpacity onPress={() => setDropdownOpen(!dropdownOpen)}>
                <EllipsisVertical color={Colors.textPrimary} size={24} />
            </TouchableOpacity>
            <View style={{
                position: 'absolute',
                opacity: dropdownOpen ? 1 : 0,
                top: 0,
                right: 0,
                transform: [{ translateY: 48 }],
                backgroundColor: Colors.light,
                borderRadius: 8,
                zIndex: 1,
                elevation: 6,
            }} pointerEvents={dropdownOpen ? 'auto' : 'none'}>
                <TouchableOpacity style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    padding: 12,
                    paddingHorizontal: 16,
                    gap: 12,
                    borderBottomWidth: 1,
                    borderColor: Colors.lightSeparator
                }}>
                    <Users color={Colors.textPrimary} size={20} />
                    <Text style={{ color: Colors.textPrimary }}>Members</Text>
                </TouchableOpacity>
                <TouchableOpacity style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    padding: 12,
                    paddingHorizontal: 16,
                    gap: 12,
                    borderBottomWidth: 1,
                    borderColor: Colors.lightSeparator
                }}>
                    <Phone color={Colors.textPrimary} size={20} />
                    <Text style={{ color: Colors.textPrimary }}>Share Number</Text>
                </TouchableOpacity>
                <TouchableOpacity style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    padding: 12,
                    paddingHorizontal: 16,
                    gap: 12,
                }}>
                    <MessageSquareX color={Colors.textPrimary} size={20} />
                    <Text style={{ color: Colors.textPrimary }}>Report</Text>
                </TouchableOpacity>
            </View>
        </View>
    </View>;
}

function MessageBox({ sendMessage }: { sendMessage: (message: string) => void }) {
    const [attachmentMenuOpen, setAttachmentMenuOpen] = useState(false);
    const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        const showSubscription = Keyboard.addListener('keyboardDidShow', () => setIsKeyboardVisible(true));
        const hideSubscription = Keyboard.addListener('keyboardDidHide', () => setIsKeyboardVisible(false));

        return () => {
            showSubscription.remove();
            hideSubscription.remove();
        };
    }, []);

    const handleSend = () => {
        if (!message) return;
        sendMessage(message);
        setMessage('');
    }

    return <KeyboardAvoidingView style={{
        paddingHorizontal: 16,
        paddingTop: 4,
        paddingBottom: 0,
    }}
        keyboardVerticalOffset={isKeyboardVisible ? 0 : -40}
        behavior="padding">
        <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: Colors.light,
            paddingHorizontal: 12,
            marginBottom: 8,
            borderRadius: 8,
            elevation: 1,
        }}>
            <TextInput style={{
                backgroundColor: 'white',
                color: Colors.textPrimary,
                flex: 1,
            }}
                placeholderTextColor={Colors.textLight}
                placeholder="Reply to @Rohit Yadav"
                multiline
                numberOfLines={3}
                value={message}
                onChangeText={setMessage}
            />
            <TouchableOpacity style={{ paddingHorizontal: 8 }} onPress={() => setAttachmentMenuOpen(!attachmentMenuOpen)}>
                <Paperclip color={Colors.textPrimary} size={20} />
            </TouchableOpacity>
            <TouchableOpacity style={{ paddingHorizontal: 8, opacity: message ? 1 : 0.4 }} onPress={handleSend}>
                <SendHorizontal color={Colors.textPrimary} size={20} />
            </TouchableOpacity>
            <View style={{
                position: 'absolute',
                top: 0,
                right: 0,
                transform: [{ translateY: '-105%' }, { translateX: -5 }],
                opacity: attachmentMenuOpen ? 1 : 0,
                backgroundColor: Colors.primary,
                flexDirection: 'row',
                alignItems: 'center',
                borderRadius: 100,
                paddingHorizontal: 8,
                zIndex: 1,
                elevation: 2,
            }} pointerEvents={attachmentMenuOpen ? 'auto' : 'none'}>
                <TouchableOpacity style={{
                    padding: 12, paddingHorizontal: 8,
                }}>
                    <Camera color={Colors.light} size={20} />
                </TouchableOpacity>
                <TouchableOpacity style={{
                    padding: 12, paddingHorizontal: 8,
                }}>
                    <Video color={Colors.light} size={20} />
                </TouchableOpacity>
                <TouchableOpacity style={{
                    padding: 12, paddingHorizontal: 8,
                }}>
                    <FileDown color={Colors.light} size={20} />
                </TouchableOpacity>
                <View style={{
                    position: 'absolute',
                    bottom: 0,
                    transform: [{ translateX: 55 }, { translateY: 5 }, { rotate: '45deg' }],
                    backgroundColor: Colors.primary,
                    width: 12,
                    height: 12,
                }} />
            </View>
        </View>
    </KeyboardAvoidingView>;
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

            await new Promise(resolve => setTimeout(resolve, 500)); // wait 500ms

            const newPage = currentPage + 1;
            console.log('loading... new page: ', newPage);
            const olderMessages = (await fetchChatPage(newPage)).chats;

            setCurrentPage(newPage);
            setMessages([...messages, ...olderMessages]);

            // Wait for the next render
            setTimeout(() => {
                const contentHeightAfter = nativeEvent.contentSize.height;
                const addedHeight = contentHeightAfter - contentHeightBefore;

                scrollViewRef.current?.scrollTo({ y: addedHeight, animated: true });

                setLoading(false);
            }, 0);
        }
    };

    const sendMessage = (message: string) => {
        setMessages(messages => {
            return [{
                id: generateRandomId(),
                message,
                sender: {
                    user_id: 'custom',
                    self: true,
                    image: '',
                    is_kyc_verified: false,
                },
                time: new Date().toISOString()
            }, ...messages];
        });
        scrollViewRef.current?.scrollToEnd({ animated: true });
    }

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
        <SafeAreaView style={{
            backgroundColor: Colors.background,
            flex: 1,
        }}>
            <Header headerDetails={headerDetails} />
            <ScrollView
                style={{ flex: 1 }}
                contentContainerStyle={{
                    gap: 10,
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
            <MessageBox sendMessage={sendMessage} />
            <StatusBar style="dark" translucent />
        </SafeAreaView>
    );
}