import EmptyStateScreen from "@/components/ui/EmptyStateScreen";
import { router } from "expo-router";
import {
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

interface ChatItem {
  id: string;
  imageURL: string | number;
  name: string;
  lastImage: string;
  timeStamp: string;
}

const screenWidth = Dimensions.get("window").width;

const Chat = () => {
  const data: ChatItem[] = [
    {
      id: "1",
      imageURL: require("@/assets/images/profile.png"),
      name: "Sarah Johnson",
      lastImage:
        "Hey, can we schedule the meeting for tomorrow at around 4 pm?",
      timeStamp: "2:30 PM",
    },
    {
      id: "2",
      imageURL: require("@/assets/images/profile.png"),
      name: "Dev Team",
      lastImage:
        "The mockups look great! Just a few minor changes and we’re good to go.",
      timeStamp: "1:15 PM",
    },
    {
      id: "3",
      imageURL: require("@/assets/images/profile.png"),
      name: "Team Chat",
      lastImage:
        "The new feature is ready for testing, let’s roll it out today.",
      timeStamp: "11:45 AM",
    },
    {
      id: "4",
      imageURL: require("@/assets/images/profile.png"),
      name: "Emma Wilson",
      lastImage:
        "I've attached the Q4 budget report for review, please share feedback.",
      timeStamp: "Yesterday",
    },
    {
      id: "5",
      imageURL: require("@/assets/images/profile.png"),
      name: "David Park",
      lastImage:
        "The client loved the presentation! They want to move forward quickly.",
      timeStamp: "Yesterday",
    },
  ];
  const handleChatPress = (id: string) => {
    router.push({
      pathname: "/(authenticated)/manager/chat/[chatId]",
      params: { chatId: id },
    });
  };
  const renderItem = (chatItem: ChatItem, index: number) => {
    const availableWidth = screenWidth - scale(48 + 12 + 16 + 16 + 60);
    const avgCharWidth = 6.2;
    const maxChars = Math.floor(availableWidth / avgCharWidth);

    const adjustedMessage =
      chatItem.lastImage.length > maxChars
        ? chatItem.lastImage.slice(0, maxChars)
        : chatItem.lastImage;

    return (
      <TouchableOpacity
        key={`${chatItem.name}-${index}`}
        style={styles.chatContainer}
        onPress={() => {
          handleChatPress(chatItem.id);
        }}
      >
        <Image
          source={
            typeof chatItem.imageURL === "string"
              ? { uri: chatItem.imageURL }
              : chatItem.imageURL
          }
          style={styles.profileImg}
        />
        <View style={styles.textContainer}>
          <View style={styles.nameRow}>
            <Text style={styles.name}>{chatItem.name}</Text>
            <Text style={styles.time}>{chatItem.timeStamp}</Text>
          </View>
          <Text style={styles.lastMessage}>
            {adjustedMessage} {chatItem.lastImage.length > maxChars && "..."}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  return data.length > 0 ? (
    <ScrollView>{data.map((item, idx) => renderItem(item, idx))}</ScrollView>
  ) : (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <EmptyStateScreen
        image={require("@/assets/images/tenant/NoMessage.png")}
        title="No Messages Yet"
        subtitle="Check back later or send a message to get started."
      />
    </View>
  );
};

export default Chat;

const styles = StyleSheet.create({
  chatContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: verticalScale(12),
    paddingHorizontal: scale(16),
    borderBottomWidth: 1,
    borderBottomColor: "#f1f1f1",
    backgroundColor: "#f9f9ff",
  },
  profileImg: {
    width: scale(48),
    height: scale(48),
    borderRadius: scale(24),
    marginRight: scale(12),
  },
  textContainer: {
    flex: 1,
    justifyContent: "center",
  },
  nameRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: verticalScale(2),
  },
  name: {
    fontSize: moderateScale(14),
    fontWeight: "700",
    color: "#1d1d4f",
  },
  time: {
    fontSize: moderateScale(12),
    color: "#7a7a9f",
  },
  lastMessage: {
    fontSize: moderateScale(13),
    color: "#9a9ab5",
  },
});
