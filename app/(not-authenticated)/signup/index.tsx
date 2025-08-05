import { AntDesign, FontAwesome } from "@expo/vector-icons";
import { Link, useRouter } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Card } from "react-native-paper";
import { scale } from "react-native-size-matters";

const Signup = () => {
  const router = useRouter();
  const handleTenantPress = () => {
    router.push("/(not-authenticated)/signup/tenant");
  };
  const handleManagerPress = () => {
    router.push("/(not-authenticated)/signup/manager");
  };
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    >
      {/* Header Section */}
      <View style={styles.headerContainer}>
        <Text style={styles.welcomeTitle}>
          Welcome! Let{`'`}s set up your account.
        </Text>
        <Text style={styles.subtitle}>Choose your role to get started</Text>
      </View>

      {/* Role Cards */}
      <View style={styles.cardsContainer}>
        {/* Tenant Card */}
        <Card style={styles.card} elevation={2} onPress={handleTenantPress}>
          <Card.Content style={styles.cardContent}>
            <View style={styles.iconContainer}>
              <View style={styles.iconCircle}>
                <AntDesign name="home" size={28} color="#ffffff" />
              </View>
            </View>
            <Text style={styles.roleTitle}>I{`'`}m a Tenant</Text>
            <Text style={styles.roleDescription}>
              Looking for a place to rent
            </Text>
          </Card.Content>
        </Card>

        {/* Manager/Landlord Card */}
        <Card style={styles.card} elevation={2} onPress={handleManagerPress}>
          <Card.Content style={styles.cardContent}>
            <View style={styles.iconContainer}>
              <View style={styles.iconCircle}>
                <FontAwesome name="building" size={28} color="#ffffff" />
              </View>
            </View>
            <Text style={styles.roleTitle}>I{`'`}m a Manager / Landlord</Text>
            <Text style={styles.roleDescription}>
              Managing rental properties
            </Text>
          </Card.Content>
        </Card>
      </View>

      {/* Sign In Link */}
      <View style={styles.signInContainer}>
        <Text style={styles.signInText}>
          Already have an Account?{" "}
          <Link href={"/(not-authenticated)/login"} style={styles.signInLink}>
            Sign In
          </Link>
        </Text>
      </View>
    </ScrollView>
  );
};

export default Signup;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f6fa",
  },
  contentContainer: {
    paddingHorizontal: scale(20),
    paddingTop: scale(60),
    paddingBottom: scale(40),
  },
  headerContainer: {
    alignItems: "center",
    marginBottom: scale(20),
    paddingHorizontal: scale(20),
  },
  welcomeTitle: {
    fontSize: scale(28),
    fontWeight: "700",
    color: "#2c3e50",
    textAlign: "center",
    marginBottom: scale(12),
    lineHeight: scale(36),
  },
  subtitle: {
    fontSize: scale(16),
    color: "#7f8c8d",
    textAlign: "center",
    fontWeight: "400",
  },
  cardsContainer: {
    gap: scale(20),
    marginBottom: scale(30),
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: scale(16),
    borderWidth: 1,
    borderColor: "#e1e8ed",
  },
  cardContent: {
    alignItems: "center",
    paddingVertical: scale(30),
    paddingHorizontal: scale(20),
  },
  iconContainer: {
    marginBottom: scale(20),
  },
  iconCircle: {
    width: scale(64),
    height: scale(64),
    borderRadius: scale(32),
    backgroundColor: "#2F61D5",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#2F61D5",
    shadowOffset: {
      width: 0,
      height: scale(4),
    },
    shadowOpacity: 0.3,
    shadowRadius: scale(8),
    elevation: 6,
  },
  roleTitle: {
    fontSize: scale(20),
    fontWeight: "600",
    color: "#2c3e50",
    marginBottom: scale(8),
    textAlign: "center",
  },
  roleDescription: {
    fontSize: scale(14),
    color: "#95a5a6",
    textAlign: "center",
    fontWeight: "400",
  },
  signInContainer: {
    alignItems: "center",
  },
  signInText: {
    fontSize: scale(14),
    color: "#7f8c8d",
  },
  signInLink: {
    color: "#4a90e2",
    fontWeight: "600",
  },
});
