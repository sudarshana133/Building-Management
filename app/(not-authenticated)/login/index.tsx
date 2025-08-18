import { handleLoginWithEmail } from "@/api/auth/index";
import { LoginPayload } from "@/api/auth/types";
import { User } from "@/schemas/validation";
import { Role } from "@/types/shared/userInfo";
import { Ionicons, SimpleLineIcons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Link, useRouter } from "expo-router";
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
import { z } from "zod";

const Login = () => {
  const [tenantOrManager, setTenantOrManager] = useState<Role>(Role.Tenant);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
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

      await AsyncStorage.multiSet([
        ["@accessToken", accessToken],
        ["@refreshToken", refreshToken],
      ]);
      if (tenantOrManager === Role.Manager) {
        router.push("/(authenticated)/manager");
      } else {
        router.push("/(authenticated)/tenant");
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
    // TODO -> Implement OTP flow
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
                    onPress={() => {}}
                  >
                    <Text style={styles.forgotPasswordText}>
                      Forgot Password?
                    </Text>
                  </TouchableOpacity>
                </>
              ) : (
                <>
                  {/* Phone Input */}
                  <TextInput
                    value={phone}
                    onChangeText={(text) => {
                      setPhone(text);
                      if (errors.phone) {
                        setErrors((prev) => ({ ...prev, phone: undefined }));
                      }
                    }}
                    label="Contact Number"
                    mode="outlined"
                    style={[
                      styles.textInput,
                      errors.phone && styles.errorInput,
                    ]}
                    outlineStyle={styles.inputOutline}
                    keyboardType="phone-pad"
                    autoComplete="tel"
                    returnKeyType="done"
                    onSubmitEditing={handlePhoneLogin}
                    error={!!errors.phone}
                    theme={{
                      colors: {
                        primary: "#4A90E2",
                        outline: errors.phone ? "#FF4444" : "#E0E0E0",
                        error: "#FF4444",
                      },
                    }}
                  />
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
                  >
                    Get OTP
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
  phoneInputContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginBottom: scale(16),
    gap: scale(12),
  },
  countryCodeContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: scale(8),
    paddingHorizontal: scale(12),
    paddingVertical: scale(16),
    gap: scale(8),
  },
  flagIcon: {
    width: scale(24),
    height: scale(16),
    borderRadius: 2,
  },
  countryCode: {
    fontSize: scale(16),
    fontWeight: "500",
    color: "#2C3E50",
  },
  phoneInput: {
    flex: 1,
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
  },
});
