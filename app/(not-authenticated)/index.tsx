import { useRouter } from "expo-router";
import { Image, StyleSheet, Text, View } from "react-native";
import { Button } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import { scale } from "react-native-size-matters";

const Welcome = () => {
  const router = useRouter();
  const handleLoginPress = () => {
    router.push("/(not-authenticated)/login");
  };
  const handleSignupPress = () => {
    router.push("/(not-authenticated)/signup");
  };
  const handleGuestPress = () => {};

  return (
    <SafeAreaView style={styles.container}>
      {/* Logo Section */}
      <View style={styles.logoContainer}>
        <Image
          source={require("../../assets/images/logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      {/* Content Section */}
      <View style={styles.contentContainer}>
        <View style={styles.textSection}>
          <Text style={styles.welcomeTitle}>Welcome</Text>
          <Text style={styles.subtitle}>
            Smart tools to simplify your rental and property experience
          </Text>
        </View>

        {/* Action Buttons */}
        <View style={styles.buttonContainer}>
          <Button
            mode="outlined"
            onPress={handleLoginPress}
            style={styles.actionButton}
            labelStyle={styles.actionButtonText}
          >
            Login
          </Button>
          <Button
            mode="outlined"
            onPress={handleSignupPress}
            style={styles.actionButton}
            labelStyle={styles.actionButtonText}
          >
            Sign Up
          </Button>
        </View>

        {/* Separator with "Or" */}
        <View style={styles.separatorContainer}>
          <View style={styles.separatorLine} />
          <Text style={styles.separatorText}>Or</Text>
          <View style={styles.separatorLine} />
        </View>

        {/* Guest Button */}
        <Button
          mode="text"
          onPress={handleGuestPress}
          style={styles.guestButtonContainer}
          labelStyle={styles.guestButtonText}
          contentStyle={styles.guestButtonContent}
        >
          Continue as Guest
        </Button>
      </View>
    </SafeAreaView>
  );
};

export default Welcome;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#320302",
    justifyContent: "space-between",
  },
  logoContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingTop: scale(60),
    paddingBottom: scale(40),
  },
  logo: {
    width: scale(280),
    height: scale(280),
  },
  contentContainer: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: scale(40),
    borderTopRightRadius: scale(40),
    paddingHorizontal: scale(24),
    paddingVertical: scale(40),
    minHeight: "50%",
    justifyContent: "space-between",
  },
  textSection: {
    alignItems: "center",
    marginBottom: scale(40),
  },
  welcomeTitle: {
    fontSize: scale(28),
    fontWeight: "600",
    color: "#1a1a1a",
    marginBottom: scale(12),
    textAlign: "center",
  },
  subtitle: {
    fontSize: scale(16),
    color: "#666666",
    textAlign: "center",
    lineHeight: scale(22),
    paddingHorizontal: scale(20),
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginBottom: scale(24),
    gap: scale(12),
  },
  actionButton: {
    flex: 1,
    borderColor: "#2F61D",
    borderWidth: scale(1),
    borderRadius: scale(8),
  },
  actionButtonText: {
    fontSize: scale(16),
    fontWeight: "500",
    color: "#25265E",
  },
  separatorContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: scale(20),
  },
  separatorLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#E0E0E0",
  },
  separatorText: {
    marginHorizontal: scale(16),
    fontSize: scale(14),
    color: "#999999",
    fontWeight: "400",
  },
  guestButtonContainer: {
    backgroundColor: "#EBEFFA",
    borderRadius: scale(4),
  },
  guestButtonContent: {
    paddingVertical: scale(4),
    backgroundColor: "#EBEFFA",
  },
  guestButtonText: {
    fontSize: scale(16),
    fontWeight: "500",
    color: "#000",
  },
});
