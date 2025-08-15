import { FontAwesome } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useLocalSearchParams } from "expo-router";
import { useEffect } from "react";
import {
  FlatList,
  Image,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { TextInput } from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

interface Message {
  id: number;
  sender: "tenant" | "manager";
  text: string;
  time: string;
}
const ChatScreen = () => {
  const { chatId } = useLocalSearchParams();
  const navigation = useNavigation();
  const messages: Message[] = [
    { id: 1, sender: "tenant", text: "Hi Felix", time: "09:30" },
    {
      id: 2,
      sender: "tenant",
      text: "I'm facing an issue with the kitchen sink — it's leaking from the pipe underneath.",
      time: "09:30",
    },
    {
      id: 3,
      sender: "tenant",
      text: "Can someone take a look?",
      time: "09:30",
    },
    {
      id: 4,
      sender: "manager",
      text: "Hi Riya, thanks for reporting. Could you please confirm if the leak is continuous or only when you use the sink?",
      time: "09:30",
    },
    {
      id: 5,
      sender: "tenant",
      text: "It leaks only when I turn on the tap. Water drips from the U-pipe below.",
      time: "09:30",
    },
    {
      id: 6,
      sender: "manager",
      text: "Noted. You'll receive a call 15 minutes before the visit. Also, please make sure the area under the sink is accessible.",
      time: "09:30",
    },
    {
      id: 7,
      sender: "manager",
      text: "Noted. You'll receive a call 15 minutes before the visit. Also, please make sure the area under the sink is accessible.",
      time: "09:30",
    },
    {
      id: 8,
      sender: "manager",
      text: "Noted. You'll receive a call 15 minutes before the visit. Also, please make sure the area under the sink is accessible.",
      time: "09:30",
    },
  ];

  useEffect(() => {
    navigation.setOptions({
      headerTitle: () => (
        <View style={styles.header}>
          <Image
            source={require("@/assets/images/profile.png")}
            style={styles.profileImg}
          />
          <Text style={styles.headerName}>Sara Chat</Text>
        </View>
      ),
      headerTitleAlign: "left",
    });
  }, [chatId]);

  if (!chatId) {
    return <Text>Chat not found</Text>;
  }

  const renderMessage = ({ item }: any) => {
    const isTenant = item.sender === "tenant";
    return (
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View
          style={[
            styles.messageContainer,
            isTenant ? styles.tenantContainer : styles.managerContainer,
          ]}
        >
          <View
            style={[
              styles.messageBubble,
              isTenant ? styles.tenantBubble : styles.managerBubble,
            ]}
          >
            <Text
              style={[
                styles.messageText,
                isTenant ? styles.tenantText : styles.managerText,
              ]}
            >
              {item.text}
            </Text>
            <Text style={styles.time}>{item.time}</Text>
          </View>
        </View>
      </KeyboardAvoidingView>
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#f9f9ff" }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 85}
      >
        {/* Messages */}
        <FlatList
          data={messages}
          renderItem={renderMessage}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={{ padding: scale(16), flexGrow: 1 }}
        />

        {/* Input */}
        <View style={styles.inputContainer}>
          <TextInput
            placeholder="Enter message"
            mode="flat"
            style={styles.input}
            underlineColor="transparent"
            activeUnderlineColor="transparent"
            right={
              <TextInput.Icon
                icon={() => <FontAwesome name="send" size={20} color="#000" />}
                style={{ borderRadius: 20, padding: 6 }}
                onPress={() => console.log("Send message")}
              />
            }
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default ChatScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9f9ff",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(10),
  },
  profileImg: {
    width: scale(36),
    height: scale(36),
    borderRadius: scale(18),
  },
  headerName: {
    fontSize: moderateScale(16),
    fontWeight: "700",
    color: "#1d1d4f",
  },
  messageContainer: {
    flexDirection: "row",
    marginVertical: verticalScale(6),
  },
  tenantContainer: {
    justifyContent: "flex-end",
    alignSelf: "flex-end",
  },
  managerContainer: {
    justifyContent: "flex-start",
    alignSelf: "flex-start",
  },
  messageBubble: {
    maxWidth: "80%",
    borderRadius: scale(12),
    padding: scale(10),
  },
  tenantBubble: {
    backgroundColor: "#eaeaf5",
    borderTopRightRadius: 0,
  },
  managerBubble: {
    backgroundColor: "#3d6ef7",
    borderTopLeftRadius: 0,
  },
  messageText: {
    fontSize: moderateScale(13),
    lineHeight: moderateScale(18),
  },
  tenantText: {
    color: "#1d1d4f",
  },
  managerText: {
    color: "#fff",
  },
  time: {
    fontSize: moderateScale(10),
    color: "#b0b0c3",
    alignSelf: "flex-end",
    marginTop: scale(4),
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: scale(10),
    paddingVertical: scale(6),
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#ececec",
  },
  input: {
    flex: 1,
    height: verticalScale(40),
    backgroundColor: "#f2f2f8",
    borderRadius: scale(20),
    fontSize: moderateScale(13),
    paddingHorizontal: scale(14),
  },
});
