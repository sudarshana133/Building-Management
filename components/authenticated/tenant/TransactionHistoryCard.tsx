import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Image, StyleSheet, Text, View } from "react-native";
import { scale } from "react-native-size-matters";

interface TransactionHistoryCardProps {
  id: string;
  propertyName: string;
  propertyId: string;
  propertyImage: string | number | null;
  date: Date | null;
  amount: number;
  status: "Paid" | "Failed" | "Pending";
}

const TransactionHistoryCard = ({
  id,
  propertyName,
  propertyId,
  propertyImage,
  date,
  amount,
  status,
}: TransactionHistoryCardProps) => {
  const formatDate = (date: Date | null) => {
    if (!date) return "N/A";
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const formatAmount = (amount: number) => {
    return `$${amount.toFixed(0)}`;
  };

  return (
    <View style={styles.container}>
      {/* Status Badge at Top Right */}
      <View
        style={[
          styles.statusContainer,
          status === "Paid"
            ? styles.paidStatus
            : status === "Failed"
            ? styles.failedStatus
            : styles.pendingStatus,
        ]}
      >
        <Text
          style={[
            styles.statusText,
            status === "Paid"
              ? styles.paidText
              : status === "Failed"
              ? styles.failedText
              : styles.pendingText,
          ]}
        >
          {status}
        </Text>
      </View>

      {/* Content Section */}
      <View style={styles.contentSection}>
        {/* Header Row - Transaction ID and Date */}
        <View style={styles.headerRow}>
          <Text style={styles.transactionId} numberOfLines={1}>
            #{id}
          </Text>
          <Text style={styles.date}>{formatDate(date)}</Text>
        </View>

        {/* Dotted Divider */}
        <View style={styles.dottedDivider} />

        {/* Bottom Row - Property Info and Amount */}
        <View style={styles.bottomRow}>
          <View style={styles.propertySection}>
            {propertyImage ? (
              <Image
                source={
                  typeof propertyImage === "string"
                    ? { uri: propertyImage }
                    : propertyImage
                }
                style={styles.propertyImage}
                resizeMode="cover"
              />
            ) : (
              <View style={[styles.propertyImage, styles.imageIconContainer]}>
                <MaterialCommunityIcons
                  name="domain"
                  size={scale(24)}
                  color="#9FA1BA"
                />
              </View>
            )}
            <View style={styles.propertyInfo}>
              <Text style={styles.propertyName} numberOfLines={1}>
                {propertyName}
              </Text>
              <Text style={styles.propertyId}>{propertyId}</Text>
            </View>
          </View>
          <Text style={styles.amount}>{formatAmount(amount)}</Text>
        </View>
      </View>
    </View>
  );
};

export default TransactionHistoryCard;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#EBEFFA",
    borderRadius: scale(8),
    marginBottom: scale(12),
    flexDirection: "column",
    alignItems: "flex-end",
    minHeight: scale(121),
  },
  statusContainer: {
    position: "absolute",
    top: 0,
    right: 0,
    paddingHorizontal: scale(10),
    paddingVertical: scale(4),
    minWidth: scale(50),
    height: scale(24),
    borderTopRightRadius: scale(8),
    borderBottomLeftRadius: scale(8),
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1,
  },
  paidStatus: {
    backgroundColor: "rgba(30, 137, 67, 0.1)",
  },
  failedStatus: {
    backgroundColor: "rgba(239, 68, 68, 0.1)",
  },
  pendingStatus: {
    backgroundColor: "rgba(156, 39, 176, 0.1)", // Purple background for Pending
  },
  statusText: {
    fontFamily: "Poppins",
    fontWeight: "500",
    fontSize: scale(10),
    textAlign: "center",
  },
  paidText: {
    color: "#1E8943",
  },
  failedText: {
    color: "#EF4444",
  },
  pendingText: {
    color: "#9C27B0", // Purple text for Pending
  },
  contentSection: {
    flex: 1,
    paddingHorizontal: scale(15),
    alignItems: "flex-start",
    paddingTop: scale(30),
    paddingBottom: scale(15),
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: scale(10),
  },
  transactionId: {
    fontFamily: "Poppins",
    fontWeight: "400",
    fontSize: scale(12),
    lineHeight: scale(18),
    color: "#25265E",
    flex: 1,
    marginRight: scale(10),
  },
  date: {
    fontFamily: "Poppins",
    fontWeight: "400",
    fontSize: scale(12),
    lineHeight: scale(18),
    color: "#9FA1BA",
    textAlign: "right",
  },
  dottedDivider: {
    height: 1,
    borderStyle: "dashed",
    borderWidth: 1,
    borderColor: "#EBEFFA",
    marginBottom: scale(10),
    alignSelf: "stretch",
  },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    flex: 1,
  },
  propertySection: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    marginRight: scale(10),
  },
  propertyImage: {
    width: scale(44),
    height: scale(44),
    borderRadius: scale(5),
    marginRight: scale(10),
    backgroundColor: "#F5F5F5",
  },
  imageIconContainer: {
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#EBEFFA",
  },
  propertyInfo: {
    flex: 1,
    justifyContent: "center",
  },
  propertyName: {
    fontFamily: "Poppins",
    fontWeight: "500",
    fontSize: scale(14),
    lineHeight: scale(21),
    color: "#25265E",
    marginBottom: scale(2),
  },
  propertyId: {
    fontFamily: "Poppins",
    fontWeight: "400",
    fontSize: scale(12),
    lineHeight: scale(18),
    color: "#9FA1BA",
  },
  amount: {
    fontFamily: "Poppins",
    fontWeight: "600",
    fontSize: scale(20),
    lineHeight: scale(30),
    textAlign: "right",
    color: "#25265E",
    minWidth: scale(60),
  },
});
