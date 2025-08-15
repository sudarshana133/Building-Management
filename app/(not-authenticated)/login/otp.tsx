import { Role } from "@/types/shared/userInfo"; // Adjust import path as needed
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Button } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import { scale } from "react-native-size-matters";

const OTP = () => {
  const router = useRouter();
  const { phoneNumber, userType, countryCode, phoneOnly } = useLocalSearchParams();
  
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [timer, setTimer] = useState(28); // 28 seconds as shown in image
  const [canResend, setCanResend] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const inputRefs = useRef([]);

  // Timer countdown effect
  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    } else {
      setCanResend(true);
    }
  }, [timer]);

  // Handle OTP input change
  const handleOtpChange = (value, index) => {
    // Only allow single digit
    if (value.length > 1) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  // Handle backspace
  const handleKeyPress = (e, index) => {
    if (e.nativeEvent.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  // Check if OTP is complete
  const isOtpComplete = otp.every((digit) => digit !== "");

  // Handle verify OTP
  const handleVerifyOtp = async () => {
    if (!isOtpComplete) return;
    
    setIsVerifying(true);
    try {
      const otpCode = otp.join("");
      console.log("Verifying OTP:", otpCode, "for phone:", phoneNumber);
      
      // TODO: Call your API to verify OTP and get tokens
      // const loginRes = await verifyOtpAndLogin(phoneNumber, otpCode, userType);
      // const { accessToken, refreshToken } = loginRes.data;

      // Simulate API call for demonstration
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Mock tokens for demonstration (replace with actual API response)
      const mockTokens = {
        accessToken: "mock_access_token_" + Date.now(),
        refreshToken: "mock_refresh_token_" + Date.now()
      };

      await AsyncStorage.multiSet([
        ["@accessToken", mockTokens.accessToken],
        ["@refreshToken", mockTokens.refreshToken],
      ]);

      // Navigate based on user type
      if (userType === Role.Manager) {
        router.replace("/(authenticated)/manager");
      } else {
        router.replace("/(authenticated)/tenant/index");
      }
    } catch (error) {
      console.error("OTP verification failed:", error);
      // You might want to show an error message to the user
      alert("OTP verification failed. Please try again.");
      // Clear OTP inputs on error
      setOtp(["", "", "", "", "", ""]);
      inputRefs.current[0]?.focus();
    } finally {
      setIsVerifying(false);
    }
  };

  // Handle resend OTP
  const handleResendOtp = async () => {
    if (!canResend || isResending) return;
    
    setIsResending(true);
    try {
      // TODO: Call your API to resend OTP
      // await sendOtpToPhone(phoneNumber);
      console.log("Resending OTP to:", phoneNumber);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setTimer(28);
      setCanResend(false);
      setOtp(["", "", "", "", "", ""]);
      inputRefs.current[0]?.focus();
      console.log("OTP Resent successfully");
    } catch (error) {
      console.error("Failed to resend OTP:", error);
      alert("Failed to resend OTP. Please try again.");
    } finally {
      setIsResending(false);
    }
  };

  // Format timer display
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  // Format phone number for display
  const formatPhoneNumber = (phone) => {
    if (!phone) return "252-547-0328"; // Fallback to your original hardcoded number
    
    const phoneStr = phone.toString();
    
    // Simple formatting based on common patterns
    if (phoneStr.startsWith('+1') && phoneStr.length === 12) {
      // US/Canada: +1 (555) 123-4567
      return phoneStr.replace(/(\+1)(\d{3})(\d{3})(\d{4})/, "$1 ($2) $3-$4");
    } else if (phoneStr.startsWith('+44') && phoneStr.length >= 12) {
      // UK: +44 20 1234 5678
      return phoneStr.replace(/(\+44)(\d{2})(\d{4})(\d{4})/, "$1 $2 $3 $4");
    } else if (phoneStr.startsWith('+91') && phoneStr.length === 13) {
      // India: +91 98765 43210
      return phoneStr.replace(/(\+91)(\d{5})(\d{5})/, "$1 $2 $3");
    }
    
    // Default formatting - just return as is
    return phoneStr;
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header with Back Button */}
      <View style={styles.headerSection}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={scale(24)} color="#333" />
        </TouchableOpacity>
      </View>

      {/* Content Section */}
      <View style={styles.contentContainer}>
        {/* Title Section */}
        <View style={styles.titleSection}>
          <Text style={styles.mainTitle}>VERIFY OTP</Text>
          <Text style={styles.subtitle}>
            Enter the code received on your phone
          </Text>
          <Text style={styles.phoneNumber}>
            {formatPhoneNumber(phoneNumber)}
          </Text>
          {userType && (
            <Text style={styles.userTypeText}>
              Logging in as {userType === Role.Manager ? 'Manager' : 'Tenant'}
            </Text>
          )}
        </View>

        {/* OTP Input Section */}
        <View style={styles.otpSection}>
          <View style={styles.otpContainer}>
            {otp.map((digit, index) => (
              <TextInput
                key={index}
                ref={(ref) => (inputRefs.current[index] = ref)}
                style={[styles.otpInput, digit && styles.otpInputFilled]}
                value={digit}
                onChangeText={(value) => handleOtpChange(value, index)}
                onKeyPress={(e) => handleKeyPress(e, index)}
                keyboardType="numeric"
                maxLength={1}
                selectTextOnFocus
                textAlign="center"
                editable={!isVerifying}
              />
            ))}
          </View>

          {/* Timer */}
          <View style={styles.timerContainer}>
            <Text style={styles.timerText}>{formatTime(timer)}</Text>
          </View>
        </View>

        {/* Verify Button */}
        <Button
          mode="contained"
          style={[
            styles.verifyButton,
            (!isOtpComplete || isVerifying) && styles.verifyButtonDisabled,
          ]}
          labelStyle={[
            styles.verifyButtonText,
            (!isOtpComplete || isVerifying) && styles.verifyButtonTextDisabled,
          ]}
          buttonColor={isOtpComplete && !isVerifying ? "#8B7ECC" : "#E0E0E0"}
          disabled={!isOtpComplete || isVerifying}
          onPress={handleVerifyOtp}
          loading={isVerifying}
        >
          {isVerifying ? "Verifying..." : "Verify OTP"}
        </Button>

        {/* Resend Section */}
        <View style={styles.resendSection}>
          <Text style={styles.resendText}>Didn{`'`}t receive yet? </Text>
          <TouchableOpacity 
            onPress={handleResendOtp} 
            disabled={!canResend || isResending}
          >
            <Text
              style={[
                styles.resendLink,
                (!canResend || isResending) && styles.resendLinkDisabled,
              ]}
            >
              {isResending ? "Resending..." : "Resend OTP"}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default OTP;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },
  headerSection: {
    paddingHorizontal: scale(20),
    paddingTop: scale(10),
    paddingBottom: scale(20),
  },
  backButton: {
    padding: scale(5),
    alignSelf: "flex-start",
  },
  contentContainer: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: scale(40),
    borderTopRightRadius: scale(40),
    paddingHorizontal: scale(24),
    paddingVertical: scale(40),
    alignItems: "center",
  },
  titleSection: {
    alignItems: "center",
    marginBottom: scale(60),
  },
  mainTitle: {
    fontSize: scale(28),
    fontWeight: "700",
    color: "#2C3E50",
    letterSpacing: 1,
    marginBottom: scale(16),
  },
  subtitle: {
    fontSize: scale(16),
    color: "#7F8C8D",
    textAlign: "center",
    marginBottom: scale(8),
  },
  phoneNumber: {
    fontSize: scale(18),
    color: "#4A90E2",
    fontWeight: "600",
    marginBottom: scale(4),
  },
  userTypeText: {
    fontSize: scale(14),
    color: "#7F8C8D",
    fontStyle: "italic",
  },
  otpSection: {
    alignItems: "center",
    marginBottom: scale(60),
  },
  otpContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: scale(12),
    marginBottom: scale(24),
  },
  otpInput: {
    width: scale(50),
    height: scale(60),
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: scale(8),
    backgroundColor: "#FFFFFF",
    fontSize: scale(24),
    fontWeight: "600",
    color: "#2C3E50",
    textAlign: "center",
  },
  otpInputFilled: {
    borderColor: "#4A90E2",
    backgroundColor: "#F8F9FF",
  },
  timerContainer: {
    alignItems: "flex-end",
    width: "100%",
    paddingRight: scale(8),
  },
  timerText: {
    fontSize: scale(16),
    color: "#4A90E2",
    fontWeight: "600",
  },
  verifyButton: {
    width: "100%",
    paddingVertical: scale(12),
    borderRadius: scale(8),
    marginBottom: scale(32),
  },
  verifyButtonDisabled: {
    backgroundColor: "#E0E0E0",
  },
  verifyButtonText: {
    fontSize: scale(16),
    fontWeight: "600",
    color: "#FFFFFF",
  },
  verifyButtonTextDisabled: {
    color: "#999999",
  },
  resendSection: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  resendText: {
    fontSize: scale(16),
    color: "#7F8C8D",
  },
  resendLink: {
    fontSize: scale(16),
    color: "#4A90E2",
    fontWeight: "600",
  },
  resendLinkDisabled: {
    color: "#CCCCCC",
  },
});