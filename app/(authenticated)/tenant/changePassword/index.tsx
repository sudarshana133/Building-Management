import PasswordUpdateForm from "@/components/authenticated/tenant/PasswordUpdateForm";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { scale, verticalScale } from "react-native-size-matters";

const ChangePassword = () => {
  const renderContent = () => (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f5f5f5" />

      <View style={styles.headerSection}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={scale(24)} color="#333" />
        </TouchableOpacity>
        <View style={styles.logoContainer}>
          <Image
            source={require("@/assets/images/logo.png")}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>
      </View>

      <View style={styles.formContainer}>
        <Text style={styles.title}>Change Password</Text>
        <PasswordUpdateForm />
      </View>
    </View>
  );
  return Platform.OS === "ios" ? (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior="padding"
      keyboardVerticalOffset={80}
    >
      {renderContent()}
    </KeyboardAvoidingView>
  ) : (
    renderContent()
  );
};

export default ChangePassword;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  headerSection: {
    paddingHorizontal: scale(20),
    paddingTop: verticalScale(10),
    paddingBottom: verticalScale(30),
    position: "relative",
    backgroundColor: "#f5f5f5",
  },
  backButton: {
    position: "absolute",
    left: scale(20),
    top: verticalScale(15),
    zIndex: 1,
    padding: scale(8),
    borderRadius: scale(20),
  },
  logoContainer: {
    alignItems: "center",
    paddingTop: verticalScale(50),
  },
  logo: {
    width: scale(80),
    height: scale(80),
  },
  formContainer: {
    flex: 1,
    backgroundColor: "white",
    borderTopLeftRadius: scale(25),
    borderTopRightRadius: scale(25),
    paddingHorizontal: scale(24),
    paddingTop: verticalScale(40),
    paddingBottom: verticalScale(30),
  },
  title: {
    fontSize: scale(24),
    fontWeight: "600",
    color: "#333",
    textAlign: "center",
    marginBottom: verticalScale(40),
  },
});
