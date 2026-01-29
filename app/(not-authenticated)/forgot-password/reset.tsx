import { forgotPassword, resetPassword } from "@/api/auth";
import { Ionicons, SimpleLineIcons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  Alert,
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
import { OtpInput } from "react-native-otp-entry";
import { Button, TextInput } from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

const ResetPassword = () => {
  const { email } = useLocalSearchParams<{ email: string }>();
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] =
    useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(30);
  const [isResending, setIsResending] = useState(false);
  const router = useRouter();

  // Timer effect for resend countdown
  useEffect(() => {
    let interval: number;
    if (resendTimer > 0) {
      interval = setInterval(() => {
        setResendTimer((prev) => prev - 1);
      }, 1000) as unknown as number;
    }
    return () => clearInterval(interval);
  }, [resendTimer]);

  const validatePassword = (password: string): string | null => {
    if (password.length < 8) {
      return "Password must be at least 8 characters";
    }
    if (!/[A-Z]/.test(password)) {
      return "Password must contain at least one uppercase letter";
    }
    if (!/[a-z]/.test(password)) {
      return "Password must contain at least one lowercase letter";
    }
    if (!/[0-9]/.test(password)) {
      return "Password must contain at least one number";
    }
    return null;
  };

  const handleResetPassword = async () => {
    if (otp.length !== 6) {
      setError("Please enter the 6-digit OTP");
      return;
    }

    if (!newPassword) {
      setError("Please enter a new password");
      return;
    }

    const passwordError = validatePassword(newPassword);
    if (passwordError) {
      setError(passwordError);
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setError("");
    setIsLoading(true);

    try {
      await resetPassword(email, otp, newPassword);
      Alert.alert(
        "Success",
        "Your password has been reset successfully. Please login with your new password.",
        [
          {
            text: "Go to Login",
            onPress: () => router.replace("/(not-authenticated)/login"),
          },
        ]
      );
    } catch (err: any) {
      setError(err.message || "Failed to reset password. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOTP = async () => {
    setIsResending(true);
    try {
      await forgotPassword(email);
      setResendTimer(30);
      setOtp("");
    } catch (err: any) {
      setError(err.message || "Failed to resend OTP");
    } finally {
      setIsResending(false);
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
              <Text style={styles.mainTitle}>Reset Password</Text>
              <Text style={styles.subtitle}>
                Enter the OTP sent to {email} and set your new password
              </Text>
            </View>

            {/* Form Section */}
            <View style={styles.formSection}>
              {/* OTP Section */}
              <View style={styles.otpSection}>
                <Text style={styles.otpLabel}>Enter 6-digit OTP</Text>
                <OtpInput
                  numberOfDigits={6}
                  focusColor="#2F61D5"
                  focusStickBlinkingDuration={500}
                  onTextChange={(text) => {
                    setOtp(text);
                    if (error) setError("");
                  }}
                  textInputProps={{
                    accessibilityLabel: "One-Time Password",
                  }}
                  theme={{
                    containerStyle: styles.otpContainer,
                    inputsContainerStyle: styles.otpInputsContainer,
                    pinCodeContainerStyle: styles.otpPinContainer,
                    pinCodeTextStyle: styles.otpPinText,
                    focusStickStyle: styles.otpFocusStick,
                    focusedPinCodeContainerStyle: styles.otpFocusedContainer,
                  }}
                />

                {/* Resend Section */}
                <View style={styles.resendSection}>
                  {resendTimer > 0 ? (
                    <Text style={styles.resendTimer}>
                      Resend OTP in {Math.floor(resendTimer / 60)}:
                      {String(resendTimer % 60).padStart(2, "0")}
                    </Text>
                  ) : (
                    <Button
                      mode="text"
                      onPress={handleResendOTP}
                      loading={isResending}
                      disabled={isResending}
                      labelStyle={styles.resendButtonLabel}
                    >
                      Resend OTP
                    </Button>
                  )}
                </View>
              </View>

              {/* New Password Input */}
              <TextInput
                value={newPassword}
                onChangeText={(text) => {
                  setNewPassword(text);
                  if (error) setError("");
                }}
                label="New Password"
                mode="outlined"
                secureTextEntry={!isPasswordVisible}
                style={styles.textInput}
                outlineStyle={styles.inputOutline}
                autoCapitalize="none"
                theme={{
                  colors: {
                    primary: "#4A90E2",
                    outline: "#E0E0E0",
                    error: "#FF4444",
                  },
                }}
                right={
                  <TextInput.Icon
                    icon={isPasswordVisible ? "eye-off" : "eye"}
                    onPress={() => setIsPasswordVisible((prev) => !prev)}
                  />
                }
              />

              {/* Confirm Password Input */}
              <TextInput
                value={confirmPassword}
                onChangeText={(text) => {
                  setConfirmPassword(text);
                  if (error) setError("");
                }}
                label="Confirm Password"
                mode="outlined"
                secureTextEntry={!isConfirmPasswordVisible}
                style={styles.textInput}
                outlineStyle={styles.inputOutline}
                autoCapitalize="none"
                returnKeyType="done"
                onSubmitEditing={handleResetPassword}
                theme={{
                  colors: {
                    primary: "#4A90E2",
                    outline: "#E0E0E0",
                    error: "#FF4444",
                  },
                }}
                right={
                  <TextInput.Icon
                    icon={isConfirmPasswordVisible ? "eye-off" : "eye"}
                    onPress={() => setIsConfirmPasswordVisible((prev) => !prev)}
                  />
                }
              />

              {/* Password Requirements */}
              <View style={styles.requirementsContainer}>
                <Text style={styles.requirementsTitle}>
                  Password requirements:
                </Text>
                <Text style={styles.requirementText}>
                  - At least 8 characters
                </Text>
                <Text style={styles.requirementText}>
                  - At least one uppercase letter
                </Text>
                <Text style={styles.requirementText}>
                  - At least one lowercase letter
                </Text>
                <Text style={styles.requirementText}>- At least one number</Text>
              </View>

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

              {/* Reset Password Button */}
              <Button
                mode="contained"
                contentStyle={styles.primaryButton}
                style={styles.button}
                labelStyle={styles.primaryButtonText}
                onPress={handleResetPassword}
                loading={isLoading}
                disabled={isLoading}
              >
                Reset Password
              </Button>
            </View>
          </View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

export default ResetPassword;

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
  },
  titleSection: {
    alignItems: "center",
    marginBottom: scale(24),
  },
  mainTitle: {
    fontSize: scale(24),
    fontWeight: "600",
    color: "#2C3E50",
    marginBottom: scale(8),
    textAlign: "center",
  },
  subtitle: {
    fontSize: scale(14),
    color: "#7F8C8D",
    textAlign: "center",
    lineHeight: scale(20),
  },
  formSection: {
    flex: 1,
    paddingBottom: scale(20),
  },
  otpSection: {
    backgroundColor: "#F8FAFC",
    borderRadius: moderateScale(12),
    padding: moderateScale(16),
    marginBottom: verticalScale(20),
  },
  otpLabel: {
    fontSize: moderateScale(16),
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: verticalScale(12),
  },
  otpContainer: {
    marginBottom: verticalScale(12),
  },
  otpInputsContainer: {
    justifyContent: "center",
  },
  otpPinContainer: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: moderateScale(8),
    width: moderateScale(40),
    height: moderateScale(48),
  },
  otpFocusedContainer: {
    borderColor: "#2F61D5",
    borderWidth: 2,
  },
  otpPinText: {
    fontSize: moderateScale(18),
    fontWeight: "600",
  },
  otpFocusStick: {
    backgroundColor: "#2F61D5",
  },
  resendSection: {
    alignItems: "center",
  },
  resendTimer: {
    fontSize: moderateScale(14),
    color: "#6B7280",
  },
  resendButtonLabel: {
    fontSize: moderateScale(14),
    color: "#2F61D5",
  },
  textInput: {
    marginBottom: scale(16),
    backgroundColor: "#FFFFFF",
  },
  inputOutline: {
    borderColor: "#E0E0E0",
    borderRadius: scale(8),
  },
  requirementsContainer: {
    marginBottom: scale(16),
    paddingHorizontal: scale(8),
  },
  requirementsTitle: {
    fontSize: scale(12),
    color: "#6B7280",
    fontWeight: "500",
    marginBottom: scale(4),
  },
  requirementText: {
    fontSize: scale(12),
    color: "#9CA3AF",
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
});
