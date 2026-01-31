import ManagerPersonalInfo from "@/components/non-authenticated/signup/manager/ManagerPersonalInfo";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

const ManagerSignup = () => {
  const renderContent = () => (
    <ScrollView
      style={styles.scrollView}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      {/* Header Section */}
      <View style={styles.headerContainer}>
        <Text style={styles.welcomeText}>Welcome! Let{`'`}s set up</Text>
        <Text style={styles.welcomeText}>your account.</Text>
        <Text style={styles.roleText}>As a Manager</Text>
      </View>

      {/* Dynamic Component */}
      <View style={styles.componentContainer}>
        <ManagerPersonalInfo
          isHeaderRequired={true}
          isPasswordFieldToBeShown={true}
        />
      </View>
    </ScrollView>
  );
  return (
    <View style={styles.container}>
      {Platform.OS === "ios" ? (
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior="padding"
          keyboardVerticalOffset={80}
        >
          {renderContent()}
        </KeyboardAvoidingView>
      ) : (
        renderContent()
      )}
    </View>
  );
};

export default ManagerSignup;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
    paddingTop: scale(20),
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: verticalScale(100),
  },
  headerContainer: {
    paddingHorizontal: scale(20),
    marginBottom: verticalScale(24),
    alignItems: "center",
  },
  welcomeText: {
    fontSize: moderateScale(24),
    fontWeight: "700",
    color: "#1F2937",
    textAlign: "center",
    lineHeight: moderateScale(32),
  },
  roleText: {
    fontSize: moderateScale(16),
    color: "#6B7280",
    marginTop: verticalScale(8),
    fontWeight: "400",
  },
  componentContainer: {
    flex: 1,
    paddingHorizontal: scale(20),
  },
});
