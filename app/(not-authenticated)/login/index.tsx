import { User } from "@/schemas/validation";
import { Ionicons, SimpleLineIcons } from "@expo/vector-icons";
import { Link, useRouter } from "expo-router";
import { useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Button, TextInput } from "react-native-paper";
import { scale } from "react-native-size-matters";

const Login = () => {
  const [tenantOrManager, setTenantOrManager] = useState<"manager" | "tenant">(
    "tenant"
  );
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
  }>({});

  const handleLogin = async () => {
    const zodRes = User.safeParse({
      email: email,
      password: password,
    });

    if (!zodRes.success) {
      const formattedErrors = zodRes.error.format();
      setErrors({
        email: formattedErrors.email?._errors[0],
        password: formattedErrors.password?._errors[0],
      });
      return;
    }

    setErrors({});
    // TODO -> Integrate the api
  };
  const handleotpPress = () => {
    router.push("/(not-authenticated)/login/otp");
  };
  return (
    <ScrollView style={styles.container}>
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
          <Text style={styles.subtitle}>Enter your credentials to Login</Text>
        </View>

        {/* User Type Selection */}
        <View style={styles.userTypeSection}>
          <View style={styles.userTypeContainer}>
            <TouchableOpacity
              style={[
                styles.userTypeButton,
                tenantOrManager === "tenant" && styles.userTypeButtonActive,
              ]}
              onPress={() => setTenantOrManager("tenant")}
            >
              <Text
                style={[
                  styles.userTypeText,
                  tenantOrManager === "tenant" && styles.userTypeTextActive,
                ]}
              >
                Tenant
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.userTypeButton,
                tenantOrManager === "manager" && styles.userTypeButtonActive,
              ]}
              onPress={() => setTenantOrManager("manager")}
            >
              <Text
                style={[
                  styles.userTypeText,
                  tenantOrManager === "manager" && styles.userTypeTextActive,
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
                  // Clear error when user starts typing
                  if (errors.email) {
                    setErrors((prev) => ({ ...prev, email: undefined }));
                  }
                }}
                label="Email Address"
                mode="outlined"
                style={[styles.textInput, errors.email && styles.errorInput]}
                outlineStyle={styles.inputOutline}
                error={!!errors.email}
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
                <TouchableOpacity onPress={() => setIsEmailOrPhone("phone")}>
                  <Text style={styles.switchLink}>Click here</Text>
                </TouchableOpacity>
              </View>

              {/* Password Input */}
              <TextInput
                value={password}
                onChangeText={(text) => {
                  setPassword(text);
                  // Clear error when user starts typing
                  if (errors.password) {
                    setErrors((prev) => ({ ...prev, password: undefined }));
                  }
                }}
                label="Password"
                mode="outlined"
                secureTextEntry={!isPasswordVisible}
                style={[styles.textInput, errors.password && styles.errorInput]}
                outlineStyle={styles.inputOutline}
                error={!!errors.password}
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
                style={styles.primaryButton}
                labelStyle={styles.primaryButtonText}
                buttonColor="#2F61D5"
                onPress={handleLogin}
              >
                Login
              </Button>

              {/* Forgot Password */}
              <TouchableOpacity
                style={styles.forgotPasswordContainer}
                onPress={() => {}}
              >
                <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
              </TouchableOpacity>
            </>
          ) : (
            <>
              {/* Phone Input with Country Code */}
              <View style={styles.phoneInputContainer}>
                {/* <View style={styles.countryCodeContainer}>
                  <Image
                    source={{ uri: "https://flagcdn.com/w40/in.png" }}
                    style={styles.flagIcon}
                  />
                  <Text style={styles.countryCode}>+91</Text>
                  <Ionicons name="chevron-down" size={16} color="#666" />
                </View> */}
                <TextInput
                  value={phone}
                  onChangeText={(text) => setPhone(text)}
                  label="Contact Number"
                  mode="outlined"
                  style={[styles.textInput, styles.phoneInput]}
                  outlineStyle={styles.inputOutline}
                  keyboardType="phone-pad"
                  theme={{
                    colors: {
                      primary: "#4A90E2",
                      outline: "#E0E0E0",
                    },
                  }}
                />
              </View>

              {/* Switch to Email */}
              <View style={styles.switchContainer}>
                <Text style={styles.switchText}>
                  Login with Email Address?{" "}
                </Text>
                <TouchableOpacity onPress={() => setIsEmailOrPhone("email")}>
                  <Text style={styles.switchLink}>Click here</Text>
                </TouchableOpacity>
              </View>

              {/* Get OTP Button */}
              <Button
                mode="contained"
                style={styles.primaryButton}
                labelStyle={styles.primaryButtonText}
                buttonColor="#2F61D5"
                onPress={handleotpPress}
              >
                Get OTP
              </Button>
            </>
          )}

          {/* Sign Up Link */}
          <View style={styles.signupContainer}>
            <Text style={styles.signupText}>Don{`'`}t have an account? </Text>
            <Link
              href={
                tenantOrManager === "tenant"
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
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    marginTop: scale(20),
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
  primaryButton: {
    paddingVertical: scale(8),
    borderRadius: scale(8),
    marginBottom: scale(16),
  },
  primaryButtonText: {
    fontSize: scale(16),
    fontWeight: "600",
    color: "#FFFFFF",
  },
  forgotPasswordContainer: {
    alignItems: "center",
    marginBottom: scale(15),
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
    marginTop: "auto",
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
