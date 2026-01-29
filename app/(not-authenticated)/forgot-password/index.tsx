import { forgotPassword } from "@/api/auth";
import { Ionicons, SimpleLineIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { Button, TextInput } from "react-native-paper";
import { scale } from "react-native-size-matters";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSendOTP = async () => {
    if (!email) {
      setError("Please enter your email address");
      return;
    }

    if (!validateEmail(email)) {
      setError("Please enter a valid email address");
      return;
    }

    setError("");
    setIsLoading(true);

    try {
      await forgotPassword(email);
      router.push({
        pathname: "/(not-authenticated)/forgot-password/reset",
        params: { email },
      });
    } catch (err: any) {
      setError(err.message || "Failed to send OTP. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Header with Back Button and Logo */}
          <View style={styles.headerSection}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => router.back()}
            >
              <Ionicons name="arrow-back" size={24} color="#333" />
            </TouchableOpacity>
            <View style={styles.logoContainer}>
              <Image
                source={require("../../../assets/images/logo.png")}
                style={styles.logo}
                resizeMode="contain"
              />
            </View>
          </View>

          {/* Content Section */}
          <View style={styles.contentContainer}>
            {/* Title Section */}
            <View style={styles.titleSection}>
              <Text style={styles.mainTitle}>Forgot Password</Text>
              <Text style={styles.subtitle}>
                Enter your email address and we{`'`}ll send you an OTP to reset
                your password
              </Text>
            </View>

            {/* Form Section */}
            <View style={styles.formSection}>
              {/* Email Input */}
              <TextInput
                value={email}
                onChangeText={(text) => {
                  setEmail(text);
                  if (error) setError("");
                }}
                label="Email Address"
                mode="outlined"
                style={[styles.textInput, error && styles.errorInput]}
                outlineStyle={styles.inputOutline}
                error={!!error}
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
                returnKeyType="done"
                onSubmitEditing={handleSendOTP}
                theme={{
                  colors: {
                    primary: "#4A90E2",
                    outline: error ? "#FF4444" : "#E0E0E0",
                    error: "#FF4444",
                  },
                }}
              />
              {error && (
                <View style={styles.errorContainer}>
                  <SimpleLineIcons
                    name="exclamation"
                    size={12}
                    color="#FF4444"
                  />
                  <Text style={styles.errorText}>{error}</Text>
                </View>
              )}

              {/* Send OTP Button */}
              <Button
                mode="contained"
                contentStyle={styles.primaryButton}
                style={styles.button}
                labelStyle={styles.primaryButtonText}
                onPress={handleSendOTP}
                loading={isLoading}
                disabled={isLoading}
              >
                Send OTP
              </Button>

              {/* Back to Login */}
              <View style={styles.loginContainer}>
                <Text style={styles.loginText}>Remember your password? </Text>
                <TouchableOpacity
                  onPress={() => router.replace("/(not-authenticated)/login")}
                >
                  <Text style={styles.loginLink}>Login</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

export default ForgotPassword;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },
  scrollView: {
    flex: 1,
    marginTop: scale(20),
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: scale(20),
  },
  headerSection: {
    paddingHorizontal: 20,
    paddingTop: scale(10),
    paddingBottom: scale(20),
    position: "relative",
  },
  backButton: {
    position: "absolute",
    left: scale(20),
    top: scale(15),
    zIndex: 1,
    padding: scale(5),
  },
  logoContainer: {
    alignItems: "center",
    paddingTop: scale(40),
  },
  logo: {
    width: scale(80),
    height: scale(80),
  },
  contentContainer: {
    flex: 1,
    backgroundColor: "#ffffff",
    borderTopLeftRadius: scale(40),
    borderTopRightRadius: scale(40),
    paddingHorizontal: scale(24),
    paddingVertical: scale(32),
    minHeight: scale(400),
  },
  titleSection: {
    alignItems: "center",
    marginBottom: scale(32),
  },
  mainTitle: {
    fontSize: scale(24),
    fontWeight: "600",
    color: "#2C3E50",
    marginBottom: scale(8),
    textAlign: "center",
  },
  subtitle: {
    fontSize: scale(16),
    color: "#7F8C8D",
    textAlign: "center",
    lineHeight: scale(22),
  },
  formSection: {
    flex: 1,
    paddingBottom: scale(20),
  },
  textInput: {
    marginBottom: scale(16),
    backgroundColor: "#FFFFFF",
  },
  inputOutline: {
    borderColor: "#E0E0E0",
    borderRadius: scale(8),
  },
  button: {
    backgroundColor: "#2F61D5",
    marginTop: scale(8),
  },
  primaryButton: {
    borderRadius: scale(8),
    marginVertical: scale(10),
  },
  primaryButtonText: {
    fontSize: scale(16),
    fontWeight: "600",
    color: "#FFFFFF",
  },
  loginContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: scale(24),
    paddingVertical: scale(10),
  },
  loginText: {
    fontSize: scale(16),
    color: "#7F8C8D",
  },
  loginLink: {
    fontSize: scale(16),
    color: "#4A90E2",
    fontWeight: "500",
  },
  errorContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: scale(16),
    marginLeft: scale(12),
    gap: scale(4),
  },
  errorText: {
    fontSize: scale(12),
    color: "#FF4444",
    marginLeft: scale(4),
  },
  errorInput: {
    marginBottom: scale(8),
    borderColor: "#FF4444",
  },
});
