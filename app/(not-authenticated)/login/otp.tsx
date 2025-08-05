import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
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
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [timer, setTimer] = useState(28); // 28 seconds as shown in image
  const [canResend, setCanResend] = useState(false);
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
  const handleVerifyOtp = () => {
    if (isOtpComplete) {
      const otpCode = otp.join("");
      console.log("OTP Verified:", otpCode);
      // Handle OTP verification logic here
    }
  };

  // Handle resend OTP
  const handleResendOtp = () => {
    if (canResend) {
      setTimer(28);
      setCanResend(false);
      setOtp(["", "", "", "", "", ""]);
      inputRefs.current[0]?.focus();
      console.log("OTP Resent");
    }
  };

  // Format timer display
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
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
          <Text style={styles.phoneNumber}>252-547-0328</Text>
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
            !isOtpComplete && styles.verifyButtonDisabled,
          ]}
          labelStyle={[
            styles.verifyButtonText,
            !isOtpComplete && styles.verifyButtonTextDisabled,
          ]}
          buttonColor={isOtpComplete ? "#8B7ECC" : "#E0E0E0"}
          disabled={!isOtpComplete}
          onPress={handleVerifyOtp}
        >
          Verify OTP
        </Button>

        {/* Resend Section */}
        <View style={styles.resendSection}>
          <Text style={styles.resendText}>Didn{`'`}t receive yet? </Text>
          <TouchableOpacity onPress={handleResendOtp} disabled={!canResend}>
            <Text
              style={[
                styles.resendLink,
                !canResend && styles.resendLinkDisabled,
              ]}
            >
              Resend OTP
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
