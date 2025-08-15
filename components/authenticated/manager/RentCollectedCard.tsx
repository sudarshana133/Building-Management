import { theme } from "@/styles/theme";
import { StyleSheet, Text, View } from "react-native";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

interface RentCollectedCardProps {
  totalAmt: number;
  totalPaidAmt: number;
  totalPendingAmt: number;
}

const RentCollectedCard = ({
  totalAmt,
  totalPaidAmt,
  totalPendingAmt,
}: RentCollectedCardProps) => {
  return (
    <View style={styles.cardContainer}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Rent Collected</Text>
        <Text style={styles.headerAmount}>${totalAmt.toLocaleString()}</Text>
      </View>
      {/* Paid / Pending Row */}
      <View style={styles.row}>
        <View style={styles.col}>
          <Text style={styles.itemAmount}>
            ${totalPaidAmt.toLocaleString()}
          </Text>
          <Text style={styles.itemLabel}>Total Paid</Text>
        </View>
        <View style={styles.col}>
          <Text style={styles.itemAmount}>
            ${totalPendingAmt.toLocaleString()}
          </Text>
          <Text style={styles.itemLabel}>Total Pending</Text>
        </View>
      </View>
    </View>
  );
};

export default RentCollectedCard;

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: "#FFF",
    borderRadius: moderateScale(14),
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
    margin: scale(12),
    marginTop: scale(20),
  },
  header: {
    backgroundColor: theme.colors.primary,
    paddingVertical: verticalScale(16),
    paddingHorizontal: scale(18),
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopLeftRadius: moderateScale(14),
    borderTopRightRadius: moderateScale(14),
  },
  headerTitle: {
    color: "#FFF",
    fontSize: moderateScale(16),
    fontWeight: "500",
    letterSpacing: 0.1,
  },
  headerAmount: {
    color: "#FFF",
    fontSize: moderateScale(22),
    fontWeight: "700",
    letterSpacing: 0.2,
  },
  row: {
    flexDirection: "row",
    paddingVertical: verticalScale(22),
    paddingHorizontal: scale(12),
    backgroundColor: "#FCFCFF",
    justifyContent: "space-between",
  },
  col: {
    flex: 1,
    alignItems: "center",
  },
  itemAmount: {
    color: theme.colors.primary,
    fontSize: moderateScale(20),
    fontWeight: "700",
    marginBottom: verticalScale(3),
  },
  itemLabel: {
    color: "#6B6D7B",
    fontSize: moderateScale(14),
    fontWeight: "400",
  },
});
