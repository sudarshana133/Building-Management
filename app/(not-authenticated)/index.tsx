import { theme } from "@/styles/theme";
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
    <SafeAreaView style={styles.container} edges={["top"]}>
      {/* Logo Section */}
      <View style={styles.logoContainer}>
        <View style={styles.logoWrapper}>
          <Image
            source={require("../../assets/images/logo.png")}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>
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
            mode="contained"
            onPress={handleLoginPress}
            labelStyle={styles.buttonLabel}
            buttonColor={theme.colors.primary}
            style={styles.mainButton}
            contentStyle={{ paddingVertical: scale(6) }}
          >
            Login
          </Button>
          <Button
            mode="outlined"
            onPress={handleSignupPress}
            style={[
              styles.secondaryButton,
              { borderColor: theme.colors.primary },
            ]}
            labelStyle={[styles.buttonLabel, { color: theme.colors.primary }]}
            contentStyle={{ paddingVertical: scale(6) }}
          >
            Sign Up
          </Button>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Welcome;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },
  logoContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingTop: scale(40),
    paddingBottom: scale(20),
  },
  logoWrapper: {
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
  },
  logo: {
    width: "80%",
    height: scale(200),
    aspectRatio: 1.5,
  },
  contentContainer: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: scale(30),
    borderTopRightRadius: scale(30),
    paddingHorizontal: scale(24),
    paddingTop: scale(32),
    paddingBottom: scale(50),
  },
  textSection: {
    alignItems: "center",
    marginBottom: scale(32),
  },
  welcomeTitle: {
    fontSize: scale(24),
    fontWeight: "700",
    color: "#1A1A1A",
    marginBottom: scale(8),
    textAlign: "center",
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: scale(14),
    color: "#666666",
    textAlign: "center",
    lineHeight: scale(22),
    paddingHorizontal: scale(10),
  },
  buttonContainer: {
    flexDirection: "column",
    width: "100%",
    gap: scale(16),
  },
  mainButton: {
    borderRadius: scale(12),
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  secondaryButton: {
    borderRadius: scale(12),
    borderWidth: 1.5,
  },
  buttonLabel: {
    fontSize: scale(16),
    fontWeight: "600",
    letterSpacing: 0.5,
    paddingVertical: scale(2),
  },
});
