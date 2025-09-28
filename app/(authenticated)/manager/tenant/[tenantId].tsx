import { getTenant } from "@/api/manager/tenant";
import TenantDetailsSkeleton from "@/components/authenticated/tenant/TenantDetailsSkeleton";
import { theme } from "@/styles/theme";
import { formatCurrency } from "@/utils/tenant-detail";
import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import { ScrollView, TextStyle, View, ViewStyle } from "react-native";
import {
  Avatar,
  Button,
  Card,
  Chip,
  Divider,
  Surface,
  Text,
} from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  moderateScale,
  scale,
  ScaledSheet,
  verticalScale,
} from "react-native-size-matters";

// --- Types ---
interface TenantUnit {
  id: string;
  type: string;
  number: string;
  size: string;
}

interface ContractPeriod {
  start: string;
  end: string;
}

interface PaymentInfo {
  amount: number;
  date: string;
  status: "paid" | "pending" | "overdue";
}

interface NextDue {
  amount: number;
  dueDate: string;
}

interface TenantData {
  id: string;
  name: string;
  email: string;
  contactNumber: string;
  address: string;
  propertyName: string;
  profilePicture?: string | null;
  contractPeriod: ContractPeriod;
  rentAmount: number;
  // lastPaidRent: PaymentInfo;
  // nextDueRent: NextDue;
  units: TenantUnit[];
  totalUnits: number;
}

interface ContactItemProps {
  iconName:
    | keyof typeof MaterialIcons.glyphMap
    | keyof typeof Ionicons.glyphMap;
  iconFamily: "MaterialIcons" | "Ionicons";
  text: string;
  style?: ViewStyle;
}

interface InfoRowProps {
  label: string;
  value: string;
  style?: ViewStyle;
}

interface PaymentCardProps {
  title: string;
  amount: string;
  date: string;
  status: "paid" | "pending" | "overdue" | "due-soon";
  getStatusColor: (status: string) => string;
  getStatusBgColor: (status: string) => string;
}

const TenantDetails: React.FC = () => {
  const { tenantId } = useLocalSearchParams<{ tenantId: string }>();
  const [tenant, setTenant] = useState<TenantData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    (async () => {
      try {
        setIsLoading(true);
        const response = await getTenant(tenantId);
        const tenantDetails = response.data;
        const units = tenantDetails.properties.map((p: any, idx: number) => ({
          id: p.apartmentId || p.propertyId || String(idx),
          type: `${p.bedrooms}BHK`,
          number: p.unitNumber,
          size: `${p.squareFootage} sq ft`,
        }));

        setTenant({
          id: tenantDetails.tenantId,
          name: `${tenantDetails.firstName} ${tenantDetails.lastName}`,
          email: tenantDetails.email,
          contactNumber: tenantDetails.phone,
          address: tenantDetails.properties[0]?.propertyAddress || "",
          propertyName: tenantDetails.properties[0]?.propertyName || "",
          profilePicture: null, // Not present in API
          contractPeriod: {
            start: tenantDetails.properties[0]?.leaseStartDate || "",
            end: tenantDetails.properties[0]?.leaseEndDate || "",
          },
          rentAmount: tenantDetails.properties[0]?.monthlyRent || 0,
          units,
          totalUnits: units.length,
          // lastPaidRent, nextDueRent: Not present in API, so NOT included
        });
      } catch (error) {
        console.log(error);
        setTenant(null);
      } finally {
        setIsLoading(false);
      }
    })();
  }, [tenantId]);

  if (isLoading || !tenant) {
    return <TenantDetailsSkeleton />;
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Section */}
        <Card style={styles.profileCard} mode="contained">
          <Card.Content style={styles.profileContent}>
            <View style={styles.profileHeader}>
              <View style={styles.avatarContainer}>
                <Avatar.Text
                  size={scale(64)}
                  label={tenant.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .toUpperCase()}
                  style={styles.avatar}
                  labelStyle={styles.avatarLabel}
                />
                <View style={styles.statusIndicator} />
              </View>
              <View style={styles.profileInfo}>
                <Text variant="headlineSmall" style={styles.tenantName}>
                  {tenant.name}
                </Text>
                <Text variant="bodyMedium" style={styles.tenantStatus}>
                  Active Tenant
                </Text>
              </View>
            </View>
            <View style={styles.contactInfo}>
              <ContactItem
                iconName="email"
                iconFamily="MaterialIcons"
                text={tenant.email}
              />
              <ContactItem
                iconName="call"
                iconFamily="Ionicons"
                text={tenant.contactNumber}
              />
              <ContactItem
                iconName="location-on"
                iconFamily="MaterialIcons"
                text={tenant.address}
              />
            </View>
          </Card.Content>
        </Card>

        {/* Property Information */}
        <Card style={styles.sectionCard} mode="contained">
          <Card.Content style={styles.cardContent}>
            <View style={styles.sectionHeader}>
              <MaterialCommunityIcons
                name="office-building"
                size={scale(22)}
                color={theme.colors.primary}
              />
              <Text variant="titleMedium" style={styles.sectionTitle}>
                Property Information
              </Text>
            </View>
            <View style={styles.propertyInfo}>
              <InfoRow label="Property Name" value={tenant.propertyName} />
              <Divider style={styles.divider} />
              <Text variant="bodyMedium" style={styles.unitsLabel}>
                Units ({tenant.totalUnits})
              </Text>
              <View style={styles.unitsContainer}>
                {tenant.units.map((unit) => (
                  <Surface key={unit.id} style={styles.unitCard} elevation={0}>
                    <View style={styles.unitInfo}>
                      <Text variant="bodyLarge" style={styles.unitNumber}>
                        {unit.number}
                      </Text>
                      <Text variant="bodySmall" style={styles.unitSize}>
                        {unit.size}
                      </Text>
                    </View>
                    <Chip
                      mode="outlined"
                      style={styles.unitChip}
                      textStyle={styles.chipText}
                    >
                      {unit.type}
                    </Chip>
                  </Surface>
                ))}
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* Contract & Payment Information */}
        <Card style={styles.sectionCard} mode="contained">
          <Card.Content style={styles.cardContent}>
            <View style={styles.sectionHeader}>
              <MaterialIcons
                name="today"
                size={scale(20)}
                color={theme.colors.primary}
              />
              <Text variant="titleMedium" style={styles.sectionTitle}>
                Contract & Payment
              </Text>
            </View>
            <View style={styles.contractInfo}>
              <InfoRow
                label="Contract Period"
                value={`${tenant.contractPeriod.start} - ${tenant.contractPeriod.end}`}
              />
              <Divider style={styles.divider} />
              <InfoRow
                label="Monthly Rent"
                value={formatCurrency(tenant.rentAmount)}
              />
              <Divider style={styles.divider} />
              {/* <View style={styles.paymentGrid}>
                <PaymentCard
                  title="Last Payment"
                  amount={formatCurrency(tenant.lastPaidRent.amount)}
                  date={tenant.lastPaidRent.date}
                  status={tenant.lastPaidRent.status}
                  getStatusColor={getStatusBgColor}
                  getStatusBgColor={getStatusBgColor}
                />
                <PaymentCard
                  title="Next Due"
                  amount={formatCurrency(tenant.nextDueRent.amount)}
                  date={tenant.nextDueRent.dueDate}
                  status="due-soon"
                  getStatusColor={getStatusColor}
                  getStatusBgColor={getStatusBgColor}
                />
              </View> */}
            </View>
          </Card.Content>
        </Card>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <Button
            mode="contained"
            style={styles.primaryButton}
            contentStyle={styles.buttonContent}
            labelStyle={styles.primaryButtonLabel}
            icon={({ size }) => (
              <MaterialIcons name="attach-money" size={size} color="#FFFFFF" />
            )}
          >
            Record Payment
          </Button>
          <Button
            mode="outlined"
            style={styles.secondaryButton}
            contentStyle={styles.buttonContent}
            labelStyle={styles.secondaryButtonLabel}
            icon={({ size }) => (
              <MaterialIcons
                name="send"
                size={size}
                color={theme.colors.primary}
              />
            )}
          >
            Send Reminder
          </Button>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// --- Helper Components ---
const ContactItem: React.FC<ContactItemProps> = ({
  iconName,
  iconFamily,
  text,
  style,
}) => {
  const renderIcon = () => {
    if (iconFamily === "MaterialIcons") {
      return (
        <MaterialIcons
          name={iconName as keyof typeof MaterialIcons.glyphMap}
          size={scale(16)}
          color={theme.colors.secondaryTextColor}
        />
      );
    } else {
      return (
        <Ionicons
          name={iconName as keyof typeof Ionicons.glyphMap}
          size={scale(16)}
          color={theme.colors.secondaryTextColor}
        />
      );
    }
  };

  return (
    <View style={[styles.contactRow, style]}>
      {renderIcon()}
      <Text variant="bodyMedium" style={styles.contactText}>
        {text}
      </Text>
    </View>
  );
};

const InfoRow: React.FC<InfoRowProps> = ({ label, value, style }) => (
  <View style={[styles.infoRowContainer, style]}>
    <Text variant="bodySmall" style={styles.infoLabel}>
      {label}
    </Text>
    <Text variant="bodyLarge" style={styles.infoValue}>
      {value}
    </Text>
  </View>
);

const PaymentCard: React.FC<PaymentCardProps> = ({
  title,
  amount,
  date,
  status,
  getStatusColor,
  getStatusBgColor,
}) => {
  const getStatusText = (status: string): string => {
    switch (status) {
      case "paid":
        return "Paid";
      case "due-soon":
        return "Due Soon";
      case "pending":
        return "Pending";
      case "overdue":
        return "Overdue";
      default:
        return status;
    }
  };

  return (
    <View style={styles.paymentCard}>
      <Text variant="bodySmall" style={styles.paymentLabel}>
        {title}
      </Text>
      <Text variant="headlineSmall" style={styles.paymentAmount}>
        {amount}
      </Text>
      <Text variant="bodySmall" style={styles.paymentDate}>
        {date}
      </Text>
      <View
        style={[
          styles.statusBadge,
          { backgroundColor: getStatusBgColor(status) },
        ]}
      >
        <Text
          variant="bodySmall"
          style={[styles.statusText, { color: getStatusColor(status) }]}
        >
          {getStatusText(status)}
        </Text>
      </View>
    </View>
  );
};

// Styles
const styles = ScaledSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  } as ViewStyle,
  scrollView: {
    flex: 1,
  } as ViewStyle,
  scrollContent: {
    paddingHorizontal: scale(16),
    paddingBottom: verticalScale(32),
  } as ViewStyle,
  profileCard: {
    backgroundColor: theme.colors.surface,
    marginBottom: verticalScale(20),
    borderRadius: scale(16),
  } as ViewStyle,
  profileContent: {
    paddingHorizontal: scale(20),
    paddingVertical: verticalScale(24),
  } as ViewStyle,
  profileHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: verticalScale(24),
  } as ViewStyle,
  avatarContainer: {
    position: "relative",
    marginRight: scale(16),
  } as ViewStyle,
  avatar: {
    backgroundColor: theme.colors.primary,
  } as ViewStyle,
  avatarLabel: {
    color: "#FFFFFF",
    fontSize: moderateScale(20),
    fontWeight: "600",
  } as TextStyle,
  statusIndicator: {
    position: "absolute",
    bottom: scale(2),
    right: scale(2),
    width: scale(16),
    height: scale(16),
    borderRadius: scale(8),
    backgroundColor: "#10B981",
    borderWidth: 2,
    borderColor: theme.colors.surface,
  } as ViewStyle,
  profileInfo: {
    flex: 1,
  } as ViewStyle,
  tenantName: {
    color: theme.colors.primaryTextColor,
    fontWeight: "700",
    marginBottom: verticalScale(4),
    textTransform: "capitalize",
  } as TextStyle,
  tenantStatus: {
    color: theme.colors.secondaryTextColor,
    fontWeight: "500",
  } as TextStyle,
  contactInfo: {
    gap: verticalScale(16),
  } as ViewStyle,
  contactItem: {} as ViewStyle,
  lastContactItem: {} as ViewStyle,
  contactRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: scale(12),
  } as ViewStyle,
  contactText: {
    flex: 1,
    color: theme.colors.primaryTextColor,
    lineHeight: verticalScale(20),
  } as TextStyle,
  sectionCard: {
    backgroundColor: theme.colors.surface,
    marginBottom: verticalScale(20),
    borderRadius: scale(16),
  } as ViewStyle,
  cardContent: {
    paddingHorizontal: scale(20),
    paddingVertical: verticalScale(20),
  } as ViewStyle,
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(8),
    marginBottom: verticalScale(20),
  } as ViewStyle,
  sectionTitle: {
    color: theme.colors.primaryTextColor,
    fontWeight: "600",
  } as TextStyle,
  propertyInfo: {
    gap: verticalScale(16),
  } as ViewStyle,
  infoRow: {} as ViewStyle,
  infoRowContainer: {
    gap: verticalScale(4),
  } as ViewStyle,
  infoLabel: {
    color: theme.colors.secondaryTextColor,
    fontWeight: "500",
  } as TextStyle,
  infoValue: {
    color: theme.colors.primaryTextColor,
    fontWeight: "600",
  } as TextStyle,
  divider: {
    backgroundColor: `${theme.colors.secondaryTextColor}`,
    marginVertical: verticalScale(4),
  } as ViewStyle,
  unitsLabel: {
    color: theme.colors.secondaryTextColor,
    fontWeight: "500",
    marginBottom: verticalScale(8),
  } as TextStyle,
  unitsContainer: {
    gap: verticalScale(12),
  } as ViewStyle,
  unitCard: {
    backgroundColor: theme.colors.secondaryBackground,
    borderRadius: scale(12),
    padding: scale(16),
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  } as ViewStyle,
  unitInfo: {
    flex: 1,
  } as ViewStyle,
  unitNumber: {
    color: theme.colors.primaryTextColor,
    fontWeight: "600",
    marginBottom: verticalScale(4),
  } as TextStyle,
  unitSize: {
    color: theme.colors.secondaryTextColor,
    fontWeight: "500",
  } as TextStyle,
  unitChip: {
    backgroundColor: `${theme.colors.primary}15`,
    borderColor: theme.colors.primary,
  } as ViewStyle,
  chipText: {
    color: theme.colors.primary,
    fontWeight: "600",
  } as TextStyle,
  contractInfo: {
    gap: verticalScale(16),
  } as ViewStyle,
  rentRow: {
    marginBottom: verticalScale(4),
  } as ViewStyle,
  paymentGrid: {
    flexDirection: "row",
    gap: scale(16),
  } as ViewStyle,
  paymentCard: {
    flex: 1,
    gap: verticalScale(8),
  } as ViewStyle,
  paymentLabel: {
    color: theme.colors.secondaryTextColor,
    fontWeight: "500",
  } as TextStyle,
  paymentAmount: {
    color: theme.colors.primaryTextColor,
    fontWeight: "700",
  } as TextStyle,
  paymentDate: {
    color: theme.colors.secondaryTextColor,
    fontWeight: "500",
  } as TextStyle,
  statusBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(6),
    borderRadius: scale(20),
    marginTop: verticalScale(4),
  } as ViewStyle,
  statusText: {
    fontWeight: "600",
    fontSize: moderateScale(12),
    textTransform: "capitalize",
  } as TextStyle,
  actionButtons: {
    gap: verticalScale(12),
    marginTop: verticalScale(8),
  } as ViewStyle,
  primaryButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: scale(12),
  } as ViewStyle,
  secondaryButton: {
    borderColor: theme.colors.primary,
    borderRadius: scale(12),
    backgroundColor: "transparent",
  } as ViewStyle,
  buttonContent: {
    paddingVertical: verticalScale(4),
  } as ViewStyle,
  primaryButtonLabel: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: moderateScale(16),
  } as TextStyle,
  secondaryButtonLabel: {
    color: theme.colors.primary,
    fontWeight: "600",
    fontSize: moderateScale(16),
  } as TextStyle,
});

export default TenantDetails;
