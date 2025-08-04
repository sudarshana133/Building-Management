import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useRef, useState } from "react";
import {
  Dimensions,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { scale } from "react-native-size-matters";

interface OnBoardingScreen {
  title: string;
  description: string;
  image: string;
}

const onBoardingScreens: OnBoardingScreen[] = [
  {
    title: "Report Maintenance Issues in Seconds",
    description:
      "Submit problems directly from your unit with photos, priority, and category — all in one place.",
    image: require("../../assets/images/onboarding/image-1.png"),
  },
  {
    title: "All Property Services at Your Fingertips",
    description:
      "Manage your lease, maintenance, messages, and more — right from your phone.",
    image: require("../../assets/images/onboarding/image-2.png"),
  },
  {
    title: "Track Every Update in Real-Time",
    description:
      "Get instant updates from property managers — from assignment to resolution.",
    image: require("../../assets/images/onboarding/image-3.png"),
  },
];

const { width: screenWidth, height: screenHeight } = Dimensions.get("window");

const OnBoarding = () => {
  const flatListRef = useRef<FlatList>(null);
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleClick = async (index: number) => {
    if (index < onBoardingScreens.length - 1) {
      flatListRef.current?.scrollToIndex({
        animated: true,
        index: index + 1,
      });
      setCurrentIndex(index + 1);
    } else {
      await AsyncStorage.setItem("isIntroShown", "true");
      router.navigate("/(not-authenticated)");
    }
  };

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        horizontal={true}
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        data={onBoardingScreens}
        onScroll={(event) => {
          const contentOffsetX = event.nativeEvent.contentOffset.x;
          const newIndex = Math.round(contentOffsetX / screenWidth);
          setCurrentIndex(newIndex);
        }}
        renderItem={({ item, index }) => (
          <View key={index} style={styles.slideContainer}>
            <View style={styles.imageContainer}>
              <Image
                source={item.image}
                style={styles.image}
                resizeMode="cover"
              />
            </View>
            <OnBoardingCard
              title={item.title}
              description={item.description}
              onPress={() => handleClick(index)}
              currentIndex={currentIndex}
            />
          </View>
        )}
      />
    </View>
  );
};

export default OnBoarding;

const OnBoardingCard = ({
  title,
  description,
  onPress,
  currentIndex,
}: {
  title: string;
  description: string;
  onPress: () => void;
  currentIndex: number;
}) => {
  return (
    <View style={styles.cardContainer}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
      <View style={styles.navigationContainer}>
        <View style={styles.paginationContainer}>
          {onBoardingScreens.map((_, index) => (
            <View
              key={index}
              style={[
                styles.paginationDot,
                {
                  backgroundColor:
                    index === currentIndex ? "#4A6FFF" : "#abbcff",
                  width: index === currentIndex ? scale(42) : scale(16),
                },
              ]}
            ></View>
          ))}
        </View>
        <TouchableOpacity
          onPress={onPress}
          style={styles.nextButton}
          activeOpacity={0.8}
        >
          <MaterialCommunityIcons
            name="chevron-right"
            size={24}
            color="white"
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  slideContainer: {
    width: screenWidth,
    height: screenHeight,
    position: "relative",
  },
  imageContainer: {
    width: "100%",
    height: "100%",
    position: "relative",
  },
  image: {
    width: "100%",
    height: "100%",
    borderRadius: 0,
  },
  title: {
    fontSize: scale(28),
    fontWeight: "800",
    color: "#1F2937",
    marginBottom: scale(12),
    textAlign: "left",
    lineHeight: scale(34),
    paddingHorizontal: scale(4),
  },
  description: {
    fontSize: scale(16),
    color: "#6B7280",
    textAlign: "left",
    lineHeight: scale(24),
    marginBottom: scale(32),
    paddingHorizontal: scale(4),
  },
  nextButton: {
    backgroundColor: "#4A6FFF",
    width: scale(56),
    height: scale(56),
    borderRadius: scale(28),
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#4A6FFF",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  cardContainer: {
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    position: "absolute",
    bottom: scale(40),
    left: scale(20),
    right: scale(20),
    borderRadius: scale(20),
    paddingTop: scale(24),
    paddingHorizontal: scale(24),
    paddingBottom: scale(20),
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 10,
    backdropFilter: "blur(10px)",
  },
  paginationDot: {
    height: scale(8),
    borderRadius: scale(4),
    marginRight: scale(3),
    transitionTimingFunction: "ease",
    transitionProperty: "all",
    transitionDuration: "0.3s",
  },
  paginationContainer: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  navigationContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: scale(8),
  },
});
