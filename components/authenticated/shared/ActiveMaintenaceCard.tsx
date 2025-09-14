import { getOpenRequestCount } from "@/api/manager/maintenance";
import Skeleton from "@/components/ui/Skeleton";
import { theme } from "@/styles/theme";
import { Feather } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Avatar, Card, TouchableRipple } from "react-native-paper";
import { scale } from "react-native-size-matters";

interface ActiveMaintenaceCardProps {
  recentIssue: string;
  recentUser: string;
  timeAgo: string;
  isPaddingRequired?: boolean;
}
const ActiveMaintenaceCard = ({
  recentIssue,
  recentUser,
  timeAgo,
  isPaddingRequired = false,
}: ActiveMaintenaceCardProps) => {
  const [openRequestsCount, setOpenRequestsCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        setIsLoading(true);
        const response = await getOpenRequestCount();
        setOpenRequestsCount(response);
      } catch {
        setOpenRequestsCount(0);
      } finally {
        setIsLoading(false);
      }
    })();
  }, []);
  return (
    <View
      style={[
        styles.boxContainer,
        !isPaddingRequired && { paddingHorizontal: scale(15) },
      ]}
    >
      {/* Left Box */}
      <Card style={styles.innerCard} mode="contained">
        <View
          style={{
            borderRadius: "50%",
            backgroundColor: theme.colors.primary,
            width: scale(40),
            height: scale(40),
            marginTop: scale(10),
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Feather name="tool" size={24} color="white" />
        </View>
        <Text style={styles.label}>Open Maintenance Request</Text>
        {!isLoading ? (
          <Text style={styles.value}>{openRequestsCount}</Text>
        ) : (
          <Skeleton width="30%"/>
        )}
        {isPaddingRequired && (
          <TouchableRipple
            onPress={() => {}}
            borderless={false}
            rippleColor="rgba(255,255,255,0.3)"
            style={styles.rippleWrapper}
          >
            <View style={styles.addBtn}>
              <Text style={styles.addText}>Add Request</Text>
            </View>
          </TouchableRipple>
        )}
      </Card>

      {/* Right Box */}
      <Card style={styles.innerCard} mode="contained">
        <View style={styles.issueHeader}>
          <Avatar.Image
            size={scale(24)}
            source={require("@/assets/images/dummy/avatar.png")}
          />
          <Text style={styles.recentUser}>{recentUser}</Text>
          <Text style={styles.timeAgo}>{timeAgo}</Text>
        </View>
        <Text style={styles.issue}>{recentIssue}</Text>
      </Card>
    </View>
  );
};
export default ActiveMaintenaceCard;
const styles = StyleSheet.create({
  boxContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: scale(8),
  },
  innerCard: {
    flex: 1,
    padding: scale(15),
    borderRadius: scale(10),
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#E5E5E5",
  },

  label: {
    fontSize: scale(11),
    color: "#888",
    marginBottom: scale(4),
  },
  value: {
    fontSize: scale(20),
    fontWeight: "bold",
    color: "#1A1A3C",
  },
  addBtn: {
    backgroundColor: "#2F61D5",
    paddingVertical: scale(10),
    borderRadius: scale(8),
    alignItems: "center",
    marginTop: scale(8),
  },
  addText: {
    color: "white",
    fontSize: scale(12),
    fontWeight: "600",
  },
  rippleWrapper: {
    borderRadius: scale(8),
    paddingVertical: scale(5),
  },
  issueHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(6),
    marginBottom: scale(6),
  },
  recentUser: {
    fontSize: scale(12),
    fontWeight: "600",
    color: "#1A1A3C",
    flex: 1,
  },
  timeAgo: {
    fontSize: scale(10),
    color: "#999",
  },
  issue: {
    fontSize: scale(12),
    color: "#333",
  },
});
