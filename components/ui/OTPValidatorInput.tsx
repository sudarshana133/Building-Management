import { sendOTP, verifyOTP } from "@/api/auth/otp";
import { COUNTRIES, Country } from "@/constants/countries";
import { theme } from "@/styles/theme";
import { OTPData } from "@/types/shared/otp";
import { UserInfo } from "@/types/shared/userInfo";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import parsePhoneNumberFromString, { AsYouType } from "libphonenumber-js";
import React, { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  Modal,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { OtpInput } from "react-native-otp-entry";
import { Button, Text, TextInput } from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

interface OTPValidatorInputProps {
  setUserDetails: React.Dispatch<React.SetStateAction<UserInfo>>;
  isPhoneOrEmail: "phone" | "email";
  onVerificationChange?: (isVerified: boolean) => void;
  onValidationError?: (error: string) => void;
  initialValue?: string;
  onFieldChange?: (fieldName: string, hasChanged: boolean) => void;
  originalValue?: string;
}

const OTPValidatorInput = ({
  setUserDetails,
  isPhoneOrEmail,
  onVerificationChange,
  onValidationError,
  initialValue = "",
  onFieldChange,
  originalValue = "",
}: OTPValidatorInputProps) => {
  const router = useRouter();
  const [inputValue, setInputValue] = useState(initialValue);
  const [selectedCountry, setSelectedCountry] = useState<Country>(
    COUNTRIES.find((c) => c.code === "IN") || COUNTRIES[0],
  ); // Default to India
  const [isCountryModalVisible, setIsCountryModalVisible] = useState(false);
  const [otpData, setOtpData] = useState<OTPData>({
    code: "",
    state: "idle",
    error: "",
    resendTimer: 0,
    attempts: 0,
  });
  const [validationError, setValidationError] = useState("");

  // Timer effect for resend countdown
  useEffect(() => {
    let interval: number;
    if (otpData.resendTimer > 0) {
      interval = setInterval(() => {
        setOtpData((prev) => ({ ...prev, resendTimer: prev.resendTimer - 1 }));
      }, 1000) as unknown as number;
    }
    return () => clearInterval(interval);
  }, [otpData.resendTimer]);

  useEffect(() => {
    if (initialValue !== inputValue) {
      setInputValue(initialValue);
    }
  }, [initialValue]);

  // Enhanced input change handler with real-time validation
  const handleInputChange = (text: string) => {
    if (isPhoneOrEmail === "phone") {
      // Format phone number as user types with selected country
      const formatter = new AsYouType(selectedCountry.code as any);
      const formatted = formatter.input(text.replace(/\D/g, ""));
      setInputValue(formatted);

      // Check if field name changed from origianal value
      const fieldName = "contactNum";
      const hasChanged = formatted !== originalValue;
      onFieldChange?.(fieldName, hasChanged);

      // Real-time validation for phone
      const phone = parsePhoneNumberFromString(formatted, {
        defaultCountry: selectedCountry.code as any,
        extract: false,
      });

      if (phone && phone.isValid()) {
        setValidationError("");
        onValidationError?.("");
      } else if (formatted.length > 0) {
        // Only show error if user has entered something
        const error = "Please enter a valid phone number";
        setValidationError(error);
        onValidationError?.(error);
      }
    } else {
      // For email, just use the text as-is
      setInputValue(text);

      // Check if initial value changed
      const fieldName = "email";
      const hasChanged = text !== originalValue;
      onFieldChange?.(fieldName, hasChanged);

      // Real-time validation for email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (emailRegex.test(text)) {
        setValidationError("");
        onValidationError?.("");
      } else if (text.length > 0) {
        // Only show error if user has entered something
        const error = "Please enter a valid email address";
        setValidationError(error);
        onValidationError?.(error);
      }
    }

    // Reset OTP state and verification when input changes
    if (otpData.state !== "idle") {
      setOtpData((prev) => ({
        ...prev,
        state: "idle",
        code: "",
        error: "",
      }));
      onVerificationChange?.(false); // Reset verification status
    }
  };

  // Handle country selection
  const handleCountrySelect = (country: Country) => {
    setSelectedCountry(country);
    setIsCountryModalVisible(false);

    // Reformat existing input with new country
    if (inputValue) {
      const formatter = new AsYouType(country.code as any);
      const formatted = formatter.input(inputValue.replace(/\D/g, ""));
      setInputValue(formatted);
    }

    // Reset OTP state when country changes
    if (otpData.state !== "idle") {
      setOtpData((prev) => ({
        ...prev,
        state: "idle",
        code: "",
        error: "",
      }));
      onVerificationChange?.(false); // Reset verification status
    }
    setValidationError("");
    onValidationError?.("");
  };

  // Enhanced validation with real-time feedback
  const validateInput = (): boolean => {
    if (isPhoneOrEmail === "phone") {
      const phone = parsePhoneNumberFromString(inputValue, {
        defaultCountry: selectedCountry.code as any,
        extract: false,
      });

      if (!phone || !phone.isValid()) {
        const error = "Please enter a valid phone number";
        setValidationError(error);
        onValidationError?.(error);
        return false;
      }

      // Update user details with formatted phone
      setUserDetails((prev) => ({
        ...prev,
        contactNum: phone.number,
      }));
      onValidationError?.(""); // Clear error
    } else {
      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(inputValue)) {
        const error = "Please enter a valid email address";
        setValidationError(error);
        onValidationError?.(error);
        return false;
      }

      // Update user details with email
      setUserDetails((prev) => ({
        ...prev,
        email: inputValue,
      }));
      onValidationError?.(""); // Clear error
    }

    return true;
  };

  // Get full phone number for API call
  const getFullPhoneNumber = (): string => {
    if (isPhoneOrEmail === "phone") {
      const phone = parsePhoneNumberFromString(inputValue, {
        defaultCountry: selectedCountry.code as any,
        extract: false,
      });
      return phone?.number || `${selectedCountry.dialCode}${inputValue}`;
    }
    return inputValue;
  };

  // Send OTP
  const handleSendOTP = async () => {
    if (!validateInput()) return;

    setOtpData((prev) => ({ ...prev, state: "sending", error: "" }));

    try {
      const valueToSend = getFullPhoneNumber();
      const result = await sendOTP(valueToSend, isPhoneOrEmail);

      if (result.success) {
        setOtpData((prev) => ({
          ...prev,
          state: "sent",
          resendTimer: 30,
          attempts: 0,
        }));
      } else {
        setOtpData((prev) => ({
          ...prev,
          state: "failed",
          error: result.message,
        }));
      }
    } catch {
      setOtpData((prev) => ({
        ...prev,
        state: "failed",
        error: "Failed to send OTP. Please try again.",
      }));
    }
  };

  // Enhanced verify OTP with verification callback
  const handleVerifyOTP = async () => {
    if (otpData.code.length !== 6) return;

    setOtpData((prev) => ({ ...prev, state: "verifying", error: "" }));

    try {
      const identifier = getFullPhoneNumber();
      const result = await verifyOTP(identifier, otpData.code, isPhoneOrEmail);

      if (result.success) {
        setOtpData((prev) => ({ ...prev, state: "verified" }));
        onVerificationChange?.(true); // Notify parent of successful verification
      } else {
        // Check if the error is about already registered email/phone
        if (result.message?.toLowerCase().includes("already registered")) {
          Alert.alert(
            "Account Exists",
            `This ${isPhoneOrEmail === "phone" ? "phone number" : "email"} is already registered. Would you like to login instead?`,
            [
              {
                text: "Cancel",
                style: "cancel",
              },
              {
                text: "Go to Login",
                onPress: () => router.replace("/(not-authenticated)/login"),
              },
            ],
          );
        }
        setOtpData((prev) => ({
          ...prev,
          state: "failed",
          error: result.message,
          attempts: prev.attempts + 1,
        }));
        onVerificationChange?.(false);
      }
    } catch {
      setOtpData((prev) => ({
        ...prev,
        state: "failed",
        error: "Verification failed. Please try again.",
        attempts: prev.attempts + 1,
      }));
      onVerificationChange?.(false);
    }
  };

  // Resend OTP
  const handleResendOTP = async () => {
    setOtpData((prev) => ({
      ...prev,
      state: "resending",
      code: "",
      error: "",
    }));

    try {
      const valueToSend = getFullPhoneNumber();
      const result = await sendOTP(valueToSend, isPhoneOrEmail);

      if (result.success) {
        setOtpData((prev) => ({
          ...prev,
          state: "sent",
          resendTimer: 30,
        }));
      } else {
        setOtpData((prev) => ({
          ...prev,
          state: "failed",
          error: result.message,
        }));
      }
    } catch {
      setOtpData((prev) => ({
        ...prev,
        state: "failed",
        error: "Failed to resend OTP. Please try again.",
      }));
    }
  };

  // Enhanced button config to check proper phone length per country
  const getButtonConfig = () => {
    const isInputValidForSending = () => {
      if (isPhoneOrEmail === "email") {
        return (
          inputValue.length > 0 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inputValue)
        );
      }

      // For phone: check if it's valid according to libphonenumber
      const phone = parsePhoneNumberFromString(inputValue, {
        defaultCountry: selectedCountry.code as any,
        extract: false,
      });
      return phone && phone.isValid();
    };

    // check if field has actually changed from initial value
    const hasFieldChanged = inputValue !== originalValue;

    switch (otpData.state) {
      case "idle":
        return {
          text: "Send OTP",
          mode: "outlined" as const,
          disabled: !hasFieldChanged || !isInputValidForSending(),
          onPress: handleSendOTP,
        };
      case "sending":
        return {
          text: "Sending...",
          mode: "outlined" as const,
          disabled: true,
          onPress: () => {},
        };
      case "sent":
      case "entering":
        return {
          text: "Verify",
          mode: "contained" as const,
          disabled: otpData.code.length !== 6,
          onPress: handleVerifyOTP,
        };
      case "verifying":
        return {
          text: "Verifying...",
          mode: "contained" as const,
          disabled: true,
          onPress: () => {},
        };
      case "verified":
        return {
          text: "✓ Verified",
          mode: "contained" as const,
          disabled: true,
          onPress: () => {},
        };
      case "failed":
        return {
          text: "Verify",
          mode: "contained" as const,
          disabled: otpData.code.length !== 6,
          onPress: handleVerifyOTP,
        };
      case "resending":
        return {
          text: "Resending...",
          mode: "outlined" as const,
          disabled: true,
          onPress: () => {},
        };
      default:
        return {
          text: "Send OTP",
          mode: "outlined" as const,
          disabled: true,
          onPress: () => {},
        };
    }
  };

  const buttonConfig = getButtonConfig();

  return (
    <View style={styles.container}>
      {/* Input Field with Country Code for Phone */}
      <View style={styles.inputContainer}>
        {isPhoneOrEmail === "phone" ? (
          <View>
            <Text style={styles.label}>Contact Number</Text>
            <View style={styles.phoneInputContainer}>
              {/* Country Code Selector */}
              <TouchableOpacity
                style={styles.countryCodeContainer}
                onPress={() => setIsCountryModalVisible(true)}
                disabled={otpData.state === "verified"}
              >
                <Text style={styles.flagIcon}>{selectedCountry.flag}</Text>
                <Text style={styles.countryCode}>
                  {selectedCountry.dialCode}
                </Text>
                <Ionicons name="chevron-down" size={16} color="#666" />
              </TouchableOpacity>

              {/* Phone Number Input */}
              <TextInput
                value={inputValue}
                onChangeText={handleInputChange}
                keyboardType="phone-pad"
                autoComplete="tel"
                disabled={otpData.state === "verified"}
                error={!!validationError}
                style={[styles.textInput, styles.phoneTextInput]}
                contentStyle={styles.textInputContent}
                placeholder="Enter phone number"
                theme={{
                  colors: {
                    primary:
                      otpData.state === "verified" ? "#22C55E" : "#2F61D5",
                    onSurfaceVariant: "#6B7280",
                    error: "#FF4444",
                  },
                }}
                right={
                  otpData.state === "verified" ? (
                    <TextInput.Icon icon="check-circle" />
                  ) : undefined
                }
              />
            </View>
          </View>
        ) : (
          // Email Input
          <TextInput
            label="Email Address"
            value={inputValue}
            onChangeText={handleInputChange}
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            disabled={otpData.state === "verified"}
            error={!!validationError}
            style={styles.textInput}
            contentStyle={styles.textInputContent}
            theme={{
              colors: {
                primary:
                  otpData.state === "verified"
                    ? "#22C55E"
                    : theme.colors.primary,
                onSurfaceVariant: "#6B7280",
                error: "#FF4444",
              },
            }}
            right={
              otpData.state === "verified" ? (
                <TextInput.Icon icon="check-circle" />
              ) : undefined
            }
          />
        )}

        {validationError && (
          <Text style={styles.errorText}>{validationError}</Text>
        )}

        <Button
          mode={buttonConfig.mode}
          onPress={buttonConfig.onPress}
          disabled={buttonConfig.disabled}
          style={[
            styles.otpButton,
            otpData.state === "verified" && styles.verifiedButton,
          ]}
          labelStyle={[
            styles.buttonLabel,
            otpData.state === "verified" && styles.verifiedButtonLabel,
          ]}
          loading={
            otpData.state === "sending" ||
            otpData.state === "verifying" ||
            otpData.state === "resending"
          }
        >
          {buttonConfig.text}
        </Button>
      </View>

      {/* OTP Input Section */}
      {(otpData.state === "sent" ||
        otpData.state === "entering" ||
        otpData.state === "verifying" ||
        otpData.state === "failed" ||
        otpData.state === "resending") && (
        <View style={styles.otpSection}>
          <Text style={styles.otpLabel}>Enter 6-digit OTP</Text>
          <Text style={styles.otpSubtext}>
            We{`'`}ve sent a verification code to your{" "}
            {isPhoneOrEmail === "phone" ? "phone number" : "email address"}
          </Text>

          <OtpInput
            numberOfDigits={6}
            focusColor="#2F61D5"
            focusStickBlinkingDuration={500}
            onTextChange={(text) => {
              setOtpData((prev) => ({ ...prev, code: text, error: "" }));
              if (text.length === 6) {
                setOtpData((prev) => ({ ...prev, state: "entering" }));
              }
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

          {/* OTP Error */}
          {otpData.error && (
            <Text style={styles.errorText}>{otpData.error}</Text>
          )}

          {/* Resend Section */}
          {otpData.state !== "resending" && (
            <View style={styles.resendSection}>
              {otpData.resendTimer > 0 ? (
                <Text style={styles.resendTimer}>
                  Resend OTP in {Math.floor(otpData.resendTimer / 60)}:
                  {String(otpData.resendTimer % 60).padStart(2, "0")}
                </Text>
              ) : (
                <Button
                  mode="text"
                  onPress={handleResendOTP}
                  labelStyle={styles.resendButtonLabel}
                >
                  Resend OTP
                </Button>
              )}
            </View>
          )}

          {/* Show resending state separately */}
          {otpData.state === "resending" && (
            <View style={styles.resendSection}>
              <Text style={styles.resendTimer}>Resending OTP...</Text>
            </View>
          )}
        </View>
      )}
      {/* Country Selection Modal */}
      <Modal
        visible={isCountryModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setIsCountryModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {/* Modal Header */}
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Country</Text>
              <TouchableOpacity
                onPress={() => setIsCountryModalVisible(false)}
                style={styles.closeButton}
              >
                <Ionicons name="close" size={24} color="#333" />
              </TouchableOpacity>
            </View>

            {/* Countries List */}
            <FlatList
              data={COUNTRIES}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.countryItem}
                  onPress={() => handleCountrySelect(item)}
                >
                  <Text style={styles.countryFlag}>{item.flag}</Text>
                  <View style={styles.countryInfo}>
                    <Text style={styles.countryName}>{item.name}</Text>
                    <Text style={styles.countryDialCode}>{item.dialCode}</Text>
                  </View>
                </TouchableOpacity>
              )}
              keyExtractor={(item) => item.code}
              showsVerticalScrollIndicator={false}
              style={styles.countriesList}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: verticalScale(8),
  },
  inputContainer: {
    marginBottom: verticalScale(16),
  },
  label: {
    fontSize: moderateScale(16),
    fontWeight: "500",
    color: "#344054",
    marginBottom: verticalScale(8),
  },
  phoneInputContainer: {
    flexDirection: "row",
    gap: scale(8),
    alignItems: "flex-start",
  },
  countryCodeContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: scale(8),
    paddingHorizontal: scale(10),
    paddingVertical: scale(16),
    gap: scale(6),
    minWidth: scale(95),
    height: moderateScale(56),
  },
  flagIcon: {
    fontSize: moderateScale(18),
  },
  countryCode: {
    fontSize: moderateScale(14),
    fontWeight: "500",
    color: "#2C3E50",
  },
  textInput: {
    fontSize: moderateScale(16),
  },
  phoneTextInput: {
    flex: 1,
  },
  textInputContent: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: moderateScale(12),
  },
  otpButton: {
    marginTop: verticalScale(8),
  },
  verifiedButton: {
    backgroundColor: "#22C55E",
  },
  buttonLabel: {
    fontSize: moderateScale(14),
    fontWeight: "600",
  },
  verifiedButtonLabel: {
    color: "#FFFFFF",
  },
  otpSection: {
    backgroundColor: "#F8FAFC",
    borderRadius: moderateScale(12),
    padding: moderateScale(16),
    marginTop: verticalScale(12),
  },
  otpLabel: {
    fontSize: moderateScale(16),
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: verticalScale(4),
  },
  otpSubtext: {
    fontSize: moderateScale(14),
    color: "#6B7280",
    marginBottom: verticalScale(16),
  },
  otpContainer: {
    marginBottom: verticalScale(16),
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
  errorText: {
    fontSize: moderateScale(12),
    color: "#FF4444",
    marginTop: verticalScale(4),
  },
  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: moderateScale(20),
    borderTopRightRadius: moderateScale(20),
    height: "60%",
    paddingBottom: verticalScale(10),
  },
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: scale(20),
    paddingVertical: verticalScale(16),
    borderBottomWidth: 1,
    borderBottomColor: "#E0E0E0",
  },
  modalTitle: {
    fontSize: moderateScale(18),
    fontWeight: "600",
    color: "#2C3E50",
  },
  closeButton: {
    padding: scale(4),
  },
  countriesList: {
    flexGrow: 1,
  },
  countryItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: scale(20),
    paddingVertical: verticalScale(12),
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  countryFlag: {
    fontSize: moderateScale(24),
    marginRight: scale(12),
  },
  countryInfo: {
    flex: 1,
  },
  countryName: {
    fontSize: moderateScale(16),
    fontWeight: "500",
    color: "#2C3E50",
    marginBottom: verticalScale(2),
  },
  countryDialCode: {
    fontSize: moderateScale(14),
    color: "#666",
  },
});

export default OTPValidatorInput;
