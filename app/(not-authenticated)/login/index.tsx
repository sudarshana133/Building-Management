import { handleLoginWithEmail } from "@/api/auth/index";
import { sendLoginOTP } from "@/api/auth/otp";
import { LoginPayload } from "@/api/auth/types";
import { User } from "@/schemas/validation";
import { Role } from "@/types/shared/userInfo";
import { Ionicons, SimpleLineIcons } from "@expo/vector-icons";
import { Link, useRouter } from "expo-router";
import * as SecureStore from "expo-secure-store";
import { useState } from "react";
import {
  FlatList,
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { Button, TextInput } from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";
import { z } from "zod";

// Country data for phone input
const COUNTRIES = [
  { name: "United States", code: "US", dialCode: "+1", flag: "🇺🇸" },
  { name: "United Kingdom", code: "GB", dialCode: "+44", flag: "🇬🇧" },
  { name: "Canada", code: "CA", dialCode: "+1", flag: "🇨🇦" },
  { name: "India", code: "IN", dialCode: "+91", flag: "🇮🇳" },
  { name: "Australia", code: "AU", dialCode: "+61", flag: "🇦🇺" },
  { name: "Germany", code: "DE", dialCode: "+49", flag: "🇩🇪" },
  { name: "France", code: "FR", dialCode: "+33", flag: "🇫🇷" },
  { name: "Japan", code: "JP", dialCode: "+81", flag: "🇯🇵" },
  { name: "China", code: "CN", dialCode: "+86", flag: "🇨🇳" },
  { name: "Brazil", code: "BR", dialCode: "+55", flag: "🇧🇷" },
  { name: "Mexico", code: "MX", dialCode: "+52", flag: "🇲🇽" },
  { name: "Russia", code: "RU", dialCode: "+7", flag: "🇷🇺" },
  { name: "South Korea", code: "KR", dialCode: "+82", flag: "🇰🇷" },
  { name: "Italy", code: "IT", dialCode: "+39", flag: "🇮🇹" },
  { name: "Spain", code: "ES", dialCode: "+34", flag: "🇪🇸" },
].sort((a, b) => a.name.localeCompare(b.name));

const Login = () => {
  const [tenantOrManager, setTenantOrManager] = useState<Role>(Role.Tenant);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedCountry, setSelectedCountry] = useState(COUNTRIES[0]); // Default to first country
  const [isCountryModalVisible, setIsCountryModalVisible] = useState(false);
  const [isEmailOrPhone, setIsEmailOrPhone] = useState<"email" | "phone">(
    "email"
  );
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const router = useRouter();
  const [errors, setErrors] = useState<{
    email?: string;
    password?: string;
    phone?: string;
    general?: string;
  }>({});
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    try {
      setIsLoading(true);
      const parsed = User.parse({ email, password });
      setErrors({});

      const loginRes: LoginPayload = await handleLoginWithEmail(
        parsed.email,
        parsed.password,
        tenantOrManager
      );
      const { accessToken, refreshToken } = loginRes.data;

      await Promise.all([
        SecureStore.setItemAsync("accessToken", accessToken),
        SecureStore.setItemAsync("refreshToken", refreshToken),
      ]);
      if (tenantOrManager === Role.Manager) {
        router.replace("/(authenticated)/manager/");
      } else {
        router.replace("/(authenticated)/tenant/");
      }
    } catch (error) {
      console.log(JSON.stringify(error));
      if (error instanceof z.ZodError) {
        const formatted = error.format();
        setErrors({
          email: formatted.email?._errors[0],
          password: formatted.password?._errors[0],
        });
      } else {
        console.error("Login failed:", error);
        setErrors({
          general: "Login failed. Please check your credentials and try again.",
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handlePhoneLogin = async () => {
    if (!phone || phone.length < 10) {
      setErrors({ phone: "Please enter a valid phone number" });
      return;
    }
    setErrors({});
    setIsLoading(true);

    try {
      // Combine country code with phone number
      const fullPhoneNumber = selectedCountry.dialCode + phone;

      // Call real API to send OTP
      const result = await sendLoginOTP(fullPhoneNumber, "phone", tenantOrManager);

      if (result.success) {
        // Navigate to OTP screen with phone number and user type
        router.push({
          pathname: "/(not-authenticated)/login/otp",
          params: {
            phoneNumber: fullPhoneNumber,
            userType: tenantOrManager,
            countryCode: selectedCountry.dialCode,
            phoneOnly: phone,
          },
        });
      } else {
        setErrors({
          general: result.message || "Failed to send OTP. Please try again.",
        });
      }
    } catch (error) {
      console.error("Failed to send OTP:", error);
      setErrors({
        general: "Failed to send OTP. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCountrySelect = (country) => {
    setSelectedCountry(country);
    setIsCountryModalVisible(false);
  };

  const renderCountryItem = ({ item }) => (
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
  );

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
              <Text style={styles.mainTitle}>Login to your account</Text>
              <Text style={styles.subtitle}>
                Enter your credentials to Login
              </Text>
            </View>

            {/* User Type Selection */}
            <View style={styles.userTypeSection}>
              <View style={styles.userTypeContainer}>
                <TouchableOpacity
                  style={[
                    styles.userTypeButton,
                    tenantOrManager === Role.Tenant &&
                      styles.userTypeButtonActive,
                  ]}
                  onPress={() => setTenantOrManager(Role.Tenant)}
                >
                  <Text
                    style={[
                      styles.userTypeText,
                      tenantOrManager === Role.Tenant &&
                        styles.userTypeTextActive,
                    ]}
                  >
                    Tenant
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.userTypeButton,
                    tenantOrManager === Role.Manager &&
                      styles.userTypeButtonActive,
                  ]}
                  onPress={() => setTenantOrManager(Role.Manager)}
                >
                  <Text
                    style={[
                      styles.userTypeText,
                      tenantOrManager === Role.Manager &&
                        styles.userTypeTextActive,
                    ]}
                  >
                    Manager
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Form Section */}
            <View style={styles.formSection}>
              {isEmailOrPhone === "email" ? (
                <>
                  {/* Email Input */}
                  <TextInput
                    value={email}
                    onChangeText={(text) => {
                      setEmail(text);
                      if (errors.email) {
                        setErrors((prev) => ({ ...prev, email: undefined }));
                      }
                    }}
                    label="Email Address"
                    mode="outlined"
                    style={[
                      styles.textInput,
                      errors.email && styles.errorInput,
                    ]}
                    outlineStyle={styles.inputOutline}
                    error={!!errors.email}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoComplete="email"
                    returnKeyType="next"
                    theme={{
                      colors: {
                        primary: "#4A90E2",
                        outline: errors.email ? "#FF4444" : "#E0E0E0",
                        error: "#FF4444",
                      },
                    }}
                  />
                  {errors.email && (
                    <View style={styles.errorContainer}>
                      <SimpleLineIcons
                        name="exclamation"
                        size={12}
                        color="#FF4444"
                      />
                      <Text style={styles.errorText}>{errors.email}</Text>
                    </View>
                  )}

                  {/* Switch to Phone */}
                  <View style={styles.switchContainer}>
                    <Text style={styles.switchText}>
                      Login with Mobile Number?{" "}
                    </Text>
                    <TouchableOpacity
                      onPress={() => setIsEmailOrPhone("phone")}
                    >
                      <Text style={styles.switchLink}>Click here</Text>
                    </TouchableOpacity>
                  </View>

                  {/* Password Input */}
                  <TextInput
                    value={password}
                    onChangeText={(text) => {
                      setPassword(text);
                      if (errors.password) {
                        setErrors((prev) => ({ ...prev, password: undefined }));
                      }
                    }}
                    label="Password"
                    mode="outlined"
                    secureTextEntry={!isPasswordVisible}
                    style={[
                      styles.textInput,
                      errors.password && styles.errorInput,
                    ]}
                    outlineStyle={styles.inputOutline}
                    error={!!errors.password}
                    autoCapitalize="none"
                    autoComplete="password"
                    returnKeyType="done"
                    onSubmitEditing={handleLogin}
                    theme={{
                      colors: {
                        primary: "#4A90E2",
                        outline: errors.password ? "#FF4444" : "#E0E0E0",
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
                  {errors.password && (
                    <View style={styles.errorContainer}>
                      <SimpleLineIcons
                        name="exclamation"
                        size={12}
                        color="#FF4444"
                      />
                      <Text style={styles.errorText}>{errors.password}</Text>
                    </View>
                  )}

                  {/* Login Button */}
                  <Button
                    mode="contained"
                    contentStyle={styles.primaryButton}
                    style={styles.button}
                    labelStyle={styles.primaryButtonText}
                    onPress={handleLogin}
                    loading={isLoading}
                    disabled={isLoading}
                  >
                    Login
                  </Button>

                  {/* Forgot Password */}
                  <TouchableOpacity
                    style={styles.forgotPasswordContainer}
                    onPress={() => router.push("/(not-authenticated)/forgot-password")}
                  >
                    <Text style={styles.forgotPasswordText}>
                      Forgot Password?
                    </Text>
                  </TouchableOpacity>
                </>
              ) : (
                <>
                  {/* Enhanced Phone Input with Country Code */}
                  <View style={styles.phoneSection}>
                    <Text style={styles.phoneLabel}>Contact Number</Text>
                    <View style={styles.phoneInputContainer}>
                      {/* Country Code Selector */}
                      <TouchableOpacity
                        style={[
                          styles.countryCodeContainer,
                          errors.phone && styles.errorInput,
                        ]}
                        onPress={() => setIsCountryModalVisible(true)}
                      >
                        <Text style={styles.flagIcon}>
                          {selectedCountry.flag}
                        </Text>
                        <Text style={styles.countryCode}>
                          {selectedCountry.dialCode}
                        </Text>
                        <Ionicons name="chevron-down" size={16} color="#666" />
                      </TouchableOpacity>

                      {/* Phone Number Input */}
                      <TextInput
                        value={phone}
                        onChangeText={(text) => {
                          setPhone(text);
                          if (errors.phone) {
                            setErrors((prev) => ({
                              ...prev,
                              phone: undefined,
                            }));
                          }
                        }}
                        label=""
                        mode="outlined"
                        style={[
                          styles.phoneInput,
                          errors.phone && styles.errorInput,
                        ]}
                        outlineStyle={styles.inputOutline}
                        keyboardType="phone-pad"
                        autoComplete="tel"
                        returnKeyType="done"
                        onSubmitEditing={handlePhoneLogin}
                        error={!!errors.phone}
                        placeholder="Enter phone number"
                        theme={{
                          colors: {
                            primary: "#4A90E2",
                            outline: errors.phone ? "#FF4444" : "#E0E0E0",
                            error: "#FF4444",
                          },
                        }}
                      />
                    </View>
                    {errors.phone && (
                      <View style={styles.errorContainer}>
                        <SimpleLineIcons
                          name="exclamation"
                          size={12}
                          color="#FF4444"
                        />
                        <Text style={styles.errorText}>{errors.phone}</Text>
                      </View>
                    )}
                  </View>

                  {/* Switch to Email */}
                  <View style={styles.switchContainer}>
                    <Text style={styles.switchText}>
                      Login with Email Address?{" "}
                    </Text>
                    <TouchableOpacity
                      onPress={() => setIsEmailOrPhone("email")}
                    >
                      <Text style={styles.switchLink}>Click here</Text>
                    </TouchableOpacity>
                  </View>

                  {/* Get OTP Button */}
                  <Button
                    mode="contained"
                    style={styles.primaryButton}
                    labelStyle={styles.primaryButtonText}
                    buttonColor="#2F61D5"
                    onPress={handlePhoneLogin}
                    loading={isLoading}
                    disabled={isLoading}
                  >
                    {isLoading ? "Sending OTP..." : "Get OTP"}
                  </Button>
                </>
              )}

              {/* General Error */}
              {errors.general && (
                <View style={styles.errorContainer}>
                  <SimpleLineIcons
                    name="exclamation"
                    size={12}
                    color="#FF4444"
                  />
                  <Text style={styles.errorText}>{errors.general}</Text>
                </View>
              )}

              {/* Sign Up Link */}
              <View style={styles.signupContainer}>
                <Text style={styles.signupText}>
                  Don{`'`}t have an account?{" "}
                </Text>
                <Link
                  href={
                    tenantOrManager === Role.Tenant
                      ? "/(not-authenticated)/signup/tenant"
                      : "/(not-authenticated)/signup/manager"
                  }
                  style={styles.signupLink}
                >
                  Signup
                </Link>
              </View>
            </View>
          </View>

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
                  renderItem={renderCountryItem}
                  keyExtractor={(item) => item.code}
                  showsVerticalScrollIndicator={false}
                  style={styles.countriesList}
                />
              </View>
            </View>
          </Modal>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

export default Login;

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
    paddingBottom: scale(20), // Extra padding at bottom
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
    minHeight: scale(600), // Ensure minimum height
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
  },
  userTypeSection: {
    marginBottom: scale(32),
  },
  userTypeContainer: {
    flexDirection: "row",
    backgroundColor: "#F8F9FA",
    borderRadius: scale(25),
    padding: scale(4),
  },
  userTypeButton: {
    flex: 1,
    paddingVertical: scale(12),
    paddingHorizontal: scale(20),
    borderRadius: scale(20),
    alignItems: "center",
  },
  userTypeButtonActive: {
    backgroundColor: "#FFFFFF",
    shadowColor: "#000",
    shadowOffset: {
      width: scale(0),
      height: scale(2),
    },
    borderWidth: 1,
    borderColor: "#2F61D5",
    shadowOpacity: 0.1,
    shadowRadius: scale(3),
    elevation: scale(3),
  },
  userTypeText: {
    fontSize: scale(16),
    fontWeight: "500",
    color: "#7F8C8D",
  },
  userTypeTextActive: {
    color: "#2C3E50",
  },
  formSection: {
    flex: 1,
    paddingBottom: scale(20), // Extra padding for keyboard
  },
  textInput: {
    marginBottom: scale(16),
    backgroundColor: "#FFFFFF",
  },
  inputOutline: {
    borderColor: "#E0E0E0",
    borderRadius: scale(8),
  },
  // Enhanced phone input styles
  phoneSection: {
    marginBottom: scale(16),
  },
  phoneLabel: {
    fontSize: moderateScale(14),
    fontWeight: "500",
    color: "#344054",
    marginBottom: verticalScale(8),
  },
  phoneInputContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: scale(8),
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
  },
  flagIcon: {
    fontSize: moderateScale(18),
  },
  countryCode: {
    fontSize: scale(14),
    fontWeight: "500",
    color: "#2C3E50",
  },
  phoneInput: {
    flex: 1,
    backgroundColor: "#FFFFFF",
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
    paddingBottom: verticalScale(20),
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
  switchContainer: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginBottom: scale(24),
  },
  switchText: {
    fontSize: scale(14),
    color: "#7F8C8D",
  },
  switchLink: {
    fontSize: scale(14),
    color: "#4A90E2",
    fontWeight: "500",
  },
  button: {
    backgroundColor: "#2F61D5",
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
  forgotPasswordContainer: {
    alignItems: "center",
    marginBottom: scale(15),
    marginTop: scale(10),
  },
  forgotPasswordText: {
    fontSize: scale(16),
    color: "#4A90E2",
    fontWeight: "500",
  },
  signupContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: scale(20), // Changed from "auto" to fixed value
    paddingVertical: scale(10),
  },
  signupText: {
    fontSize: scale(16),
    color: "#7F8C8D",
  },
  signupLink: {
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
