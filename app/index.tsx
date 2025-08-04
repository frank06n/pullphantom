import { StatusBar } from "expo-status-bar";
import { Image, KeyboardAvoidingView, ScrollView, TextInput, Touchable, TouchableOpacity, View } from "react-native";
import Text from "../components/Text";
import { ArrowLeft, EllipsisVertical, Paperclip, SendHorizontal, SquarePen } from "lucide-react-native";
import Constants from "expo-constants";
import { Colors } from "../constants/colors";

export default function Chat() {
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
                        Trip 1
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
                    <Image source={{ uri: 'https://fastly.picsum.photos/id/648/160/160.jpg?hmac=AqrvRqv79fFWHWjjjm_Cn7QPPJ2JVox_CLRgzISsO4o' }}
                        style={{
                            width: 48,
                            height: 48,
                            borderRadius: 24
                        }}>

                    </Image>
                    <View style={{ flex: 1 }}>
                        <Text style={{
                            fontSize: 18,
                            color: Colors.textSecondary
                        }}>
                            {"From "}
                            <Text _fontWeight="600" style={{ color: Colors.textPrimary }}>IGI Airport, T3</Text>
                        </Text>
                        <Text style={{
                            fontSize: 18,
                            color: Colors.textSecondary
                        }}>
                            {"To "}
                            <Text _fontWeight="600" style={{ color: Colors.textPrimary }}>Sector 28</Text>
                        </Text>
                    </View>
                    <TouchableOpacity>
                        <EllipsisVertical color={Colors.textPrimary} size={24} />
                    </TouchableOpacity>
                </View>
            </View>
            <ScrollView>
            </ScrollView>
            <KeyboardAvoidingView style={{
                padding: 16,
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