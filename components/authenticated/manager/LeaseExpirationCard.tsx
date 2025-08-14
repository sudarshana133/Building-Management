import { Image, StyleSheet, Text, View } from "react-native";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

interface LeaseExpirationCardProps {
  leaseTermStart: string;
  leaseTermEnd: string;
  leaseDuration: string;
  propertyName: string;
  propertyId: string;
  propertyAddress: string;
  imageSource?: any; // Optional: pass an image source as prop
}

const LeaseExpirationCard = ({
  leaseTermStart,
  leaseTermEnd,
  leaseDuration,
  propertyName,
  propertyId,
  propertyAddress,
  imageSource,
}: LeaseExpirationCardProps) => {
  return (
    <View style={styles.cardContainer}>
      {/* Header */}
      <Text style={styles.cardTitle}>Upcoming Lease Expirations</Text>
      <View style={styles.metaRow}>
        <View style={styles.metaCol}>
          <Text style={styles.metaLabel}>Lease Term</Text>
          <Text style={styles.metaValue}>
            {leaseTermStart} - {leaseTermEnd}
          </Text>
        </View>
        <View style={styles.metaCol}>
          <Text style={styles.metaLabel}>Lease Duration</Text>
          <Text style={styles.metaValue}>{leaseDuration}</Text>
        </View>
      </View>

      {/* Property Info */}
      <View style={styles.propertyInfoRow}>
        <Image
          source={
            imageSource
              ? imageSource
              : require("@/assets/images/dummy/image.png")
          }
          style={styles.propertyImage}
          resizeMode="cover"
        />
        <View style={styles.propertyDetails}>
          <Text style={styles.propertyName}>{propertyName}</Text>
          <Text style={styles.propertyId}>{propertyId}</Text>
          <Text style={styles.propertyAddress}>{propertyAddress}</Text>
        </View>
      </View>
    </View>
  );
};

export default LeaseExpirationCard;

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: "#FFF",
    borderRadius: moderateScale(14),
    padding: scale(16),
    marginVertical: verticalScale(10),
    marginHorizontal: scale(15),
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  cardTitle: {
    fontSize: moderateScale(17),
    fontWeight: "600",
    color: "#2F61D5",
    marginBottom: verticalScale(8),
    letterSpacing: 0.1,
  },
  metaRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: verticalScale(13),
  },
  metaCol: {
    flex: 1,
  },
  metaLabel: {
    fontSize: moderateScale(13),
    color: "#9CA3AF",
    marginBottom: verticalScale(2),
  },
  metaValue: {
    fontSize: moderateScale(14),
    color: "#1A1A3C",
    fontWeight: "500",
  },
  propertyInfoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: verticalScale(3),
  },
  propertyImage: {
    width: scale(60),
    height: scale(60),
    borderRadius: moderateScale(12),
    backgroundColor: "#F6F6F9",
    marginRight: scale(13),
  },
  propertyDetails: {
    flex: 1,
    justifyContent: "center",
  },
  propertyName: {
    fontSize: moderateScale(15),
    color: "#1A1A3C",
    fontWeight: "600",
    marginBottom: verticalScale(2),
  },
  propertyId: {
    fontSize: moderateScale(12),
    color: "#6B6D7B",
    fontWeight: "500",
    marginBottom: verticalScale(2),
  },
  propertyAddress: {
    fontSize: moderateScale(12),
    color: "#6B7280",
    fontWeight: "400",
  },
});
