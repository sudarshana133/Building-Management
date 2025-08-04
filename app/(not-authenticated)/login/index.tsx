import { Link, useRouter } from "expo-router";
import { useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Button, TextInput } from "react-native-paper";
import { SafeAreaProvider } from "react-native-safe-area-context";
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

  return isEmailOrPhone === "email" ? (
    <SafeAreaProvider style={styles.container}>
      <View>
        <Image source={require("../../../assets/images/logo.png")} />
      </View>
      <View>
        <View>
          <Text>Login to your account</Text>
          <Text>Enter your credentials to Login</Text>
        </View>
        <View>
          <View>
            <Button onPress={() => setTenantOrManager("tenant")}>Tenant</Button>
            <Button onPress={() => setTenantOrManager("manager")}>
              Manager
            </Button>
          </View>
        </View>
        <View>
          <TextInput
            value={email}
            onChangeText={(text) => setEmail(text)}
            label="Email Address"
          />
          <Text>
            Login with Mobile Number?{" "}
            <Button onPress={() => setIsEmailOrPhone("phone")}>
              Click here
            </Button>
          </Text>
          <TextInput
            value={password}
            onChangeText={(text) => setPassword(text)}
            label="Password"
            secureTextEntry={!isPasswordVisible}
            right={
              <TextInput.Icon
                icon={isPasswordVisible ? "eye-off" : "eye"}
                onPress={() => setIsPasswordVisible((prev) => !prev)}
              />
            }
          />
          <Button>Login</Button>
          <TouchableOpacity onPress={() => {}}>
            <Text>Forgot Password?</Text>
          </TouchableOpacity>
          <View>
            <Text>Don{`'`}t have an account?</Text>
            <Link
              href={
                tenantOrManager === "tenant"
                  ? "/(not-authenticated)/tenant/signup"
                  : "/(not-authenticated)/manager/signup"
              }
            >
              Signup
            </Link>
          </View>
        </View>
      </View>
    </SafeAreaProvider>
  ) : (
    <SafeAreaProvider style={styles.container}>
      <View>
        <Image source={require("../../../assets/images/logo.png")} />
      </View>
      <View>
        <View>
          <Text>Login to your account</Text>
          <Text>Enter your credentials to Login</Text>
        </View>
        <View>
          <View>
            <Button onPress={() => setTenantOrManager("tenant")}>Tenant</Button>
            <Button onPress={() => setTenantOrManager("manager")}>
              Manager
            </Button>
          </View>
        </View>
        <View>
          <TextInput
            value={phone}
            onChangeText={(text) => setPhone(text)}
            placeholder="Contact Number"
          />
          <Text>
            Login with Email Address?
            <Button onPress={() => setIsEmailOrPhone("email")}>
              Click here
            </Button>
          </Text>
          {/* Get OTP handler */}
          <Button onPress={() => {}}>Get OTP</Button>
          <View>
            <Text>Don{`'`}t have an account?</Text>
            <Link
              href={
                tenantOrManager === "tenant"
                  ? "/(not-authenticated)/tenant/signup"
                  : "/(not-authenticated)/manager/signup"
              }
            >
              Signup
            </Link>
          </View>
        </View>
      </View>
    </SafeAreaProvider>
  );
};
export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    justifyContent: "space-between",
  },
});
