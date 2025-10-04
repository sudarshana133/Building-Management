import { getTenant } from "@/api/manager/tenant";
import TenantDetailsSkeleton from "@/components/authenticated/tenant/TenantDetailsSkeleton";
import { theme } from "@/styles/theme";
import { dateFormatFromString } from "@/utils/date-format";
import { formatCurrency } from "@/utils/tenant-detail";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { router, useFocusEffect, useLocalSearchParams } from "expo-router";
import React, { useCallback, useState } from "react";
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
  propertyName: string;
  propertyAddress: string;
  leaseStartDate: string;
  leaseEndDate: string;
  monthlyRent: number;
  connectionId: string;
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
  photo: string | null;
  accountStatus: string;
}

interface PropertyInfo {
  propertyName: string;
  propertyAddress: string;
  units: TenantUnit[];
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
  const [properties, setProperties] = useState<PropertyInfo[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      const fetchTenantDetails = async () => {
        try {
          setIsLoading(true);
          const response = await getTenant(tenantId);
          const tenantDetails = response.data;

          if (!isActive) return;

          // Group by property
          const grouped: { [name: string]: PropertyInfo } = {};
          tenantDetails.properties.forEach((p: any, idx: number) => {
            if (!grouped[p.propertyName]) {
              grouped[p.propertyName] = {
                propertyName: p.propertyName,
                propertyAddress: p.propertyAddress,
                units: [],
              };
            }
            grouped[p.propertyName].units.push({
              id: p.apartmentId || p.propertyId || String(idx),
              type: `${p.bedrooms}BHK`,
              number: p.unitNumber,
              size: `${p.squareFootage} sq ft`,
              propertyName: p.propertyName,
              propertyAddress: p.propertyAddress,
              leaseStartDate: p.leaseStartDate,
              leaseEndDate: p.leaseEndDate,
              monthlyRent: p.monthlyRent,
              connectionId: p.connectionId,
            });
          });

          setTenant({
            id: tenantDetails.tenantId,
            name: `${tenantDetails.firstName} ${tenantDetails.lastName}`,
            email: tenantDetails.email,
            photo: tenantDetails.photo,
            contactNumber: tenantDetails.phone,
            accountStatus: tenantDetails.accountStatus,
            address: tenantDetails?.properties[0].propertyAddress || "",
            propertyName: "",
            profilePicture: null,
            contractPeriod: { start: "", end: "" },
            rentAmount: tenantDetails.totalMonthlyRent,
            units: tenantDetails.properties.map((p: any, idx: number) => ({
              id: p.apartmentId || p.propertyId || String(idx),
              type: `${p.bedrooms}BHK`,
              number: p.unitNumber,
              size: `${p.squareFootage} sq ft`,
              propertyName: p.propertyName,
              propertyAddress: p.propertyAddress,
              leaseStartDate: p.leaseStartDate,
              leaseEndDate: p.leaseEndDate,
              monthlyRent: p.monthlyRent,
              connectionId: p.connectionId,
            })),
            totalUnits: tenantDetails.properties.length,
          });

          setProperties(Object.values(grouped));
        } finally {
          if (isActive) {
            setIsLoading(false);
          }
        }
      };

      fetchTenantDetails();

      return () => {
        isActive = false;
      };
    }, [tenantId])
  );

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
                {tenant.photo ? (
                  <Avatar.Image source={{ uri: tenant.photo }} />
                ) : (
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
                )}
                {tenant.accountStatus === "ACTIVE" && (
                  <View style={styles.statusIndicator} />
                )}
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
              {tenant.address !== "" && (
                <ContactItem
                  iconName="location-on"
                  iconFamily="MaterialIcons"
                  text={tenant.address}
                />
              )}
            </View>
          </Card.Content>
        </Card>

        {/* Property Information */}
        <Text variant="titleMedium" style={styles.unitsLabel}>
          Properties & Units
        </Text>
        <View style={styles.propertyGroupContainer}>
          {properties.map((property, propertyIdx) => (
            <View key={propertyIdx} style={styles.propertyCard}>
              {/* Property Header */}
              <View style={styles.propertyHeader}>
                <View style={styles.propertyIconBox}>
                  <MaterialCommunityIcons
                    name="home-city"
                    size={scale(22)}
                    color={theme.colors.primary}
                  />
                </View>
                <View>
                  <Text variant="titleMedium" style={styles.propertyName}>
                    {property.propertyName}
                  </Text>
                  <Text variant="bodySmall" style={styles.propertyAddress}>
                    {property.propertyAddress}
                  </Text>
                </View>
              </View>
              {/* Units */}
              <View style={styles.unitsList}>
                {property.units.map((unit, unitIdx) => (
                  <Surface
                    key={unitIdx}
                    style={[
                      styles.unitCard,
                      {
                        borderLeftColor: theme.colors.primary,
                        borderLeftWidth: 3,
                        marginTop:
                          unitIdx === 0 ? verticalScale(8) : verticalScale(16),
                      },
                    ]}
                    elevation={1}
                  >
                    <View style={styles.unitHeaderRow}>
                      <Chip
                        style={styles.unitTypeChip}
                        textStyle={styles.unitTypeText}
                        mode="outlined"
                      >
                        {unit.number}
                      </Chip>
                      <Text variant="bodyLarge" style={styles.unitNumber}>
                        {unit.type}
                      </Text>
                    </View>
                    <View style={styles.unitInfoRow}>
                      <Text variant="labelMedium">Contract</Text>
                      <Text variant="bodySmall" style={styles.unitLeasePeriod}>
                        {dateFormatFromString(unit.leaseStartDate)} -{" "}
                        {dateFormatFromString(unit.leaseEndDate)}
                      </Text>
                    </View>
                    <View style={styles.unitInfoRow}>
                      <Text variant="labelMedium">Monthly Rent</Text>
                      <Text variant="bodySmall" style={styles.unitRent}>
                        {formatCurrency(unit.monthlyRent)}
                      </Text>
                    </View>
                    <View style={styles.buttonsContainer}>
                      <Button
                        style={styles.buttonStyle}
                        onPress={() => {
                          router.push({
                            pathname: "/(authenticated)/manager/[leaseId]",
                            params: { leaseId: unit.connectionId },
                          });
                        }}
                      >
                        View Details
                      </Button>
                      <Button
                        style={styles.buttonStyle}
                        icon="pencil"
                        onPress={() => {
                          router.push({
                            pathname: "/(authenticated)/manager/addTenant",
                            params: { tenantId: unit.connectionId },
                          });
                        }}
                      >
                        Edit Details
                      </Button>
                    </View>
                  </Surface>
                ))}
              </View>
            </View>
          ))}
        </View>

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
                value={
                  tenant.totalUnits === 1
                    ? `${tenant.contractPeriod.start} - ${tenant.contractPeriod.end}`
                    : "See units for details"
                }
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
    color: theme.colors.primaryTextColor,
    fontWeight: "500",
    marginBottom: verticalScale(8),
    marginRight: scale(4),
  } as TextStyle,
  unitsContainer: {
    gap: verticalScale(12),
  } as ViewStyle,
  unitInfo: {
    flex: 1,
  } as ViewStyle,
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
  propertyGroupContainer: {
    gap: verticalScale(20),
    marginTop: verticalScale(8),
  },
  propertyCard: {
    backgroundColor: "#EEF2F7", // Lighter for contrast to surface
    borderRadius: scale(18),
    padding: scale(18),
    shadowColor: "#133c53",
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: scale(12),
    shadowOpacity: 0.13,
    marginBottom: verticalScale(18),
    borderWidth: 1,
    borderColor: "#E4E9F2",
  },

  propertyHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: verticalScale(12),
    gap: scale(12),
  },

  propertyIconBox: {
    width: scale(38),
    height: scale(38),
    borderRadius: scale(19),
    backgroundColor: theme.colors.primary + "15",
    justifyContent: "center",
    alignItems: "center",
    marginRight: scale(10),
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 1, height: 2 },
    shadowRadius: 4,
    shadowOpacity: 0.14,
  },

  propertyName: {
    color: theme.colors.primaryTextColor,
    fontWeight: "700",
    fontSize: moderateScale(18),
    marginBottom: verticalScale(2),
  },

  propertyAddress: {
    color: theme.colors.secondaryTextColor,
    fontWeight: "400",
    fontSize: moderateScale(14),
    marginBottom: verticalScale(4),
  },

  unitsList: {
    gap: verticalScale(13),
  },

  unitCard: {
    backgroundColor: "#FAFBFF",
    borderRadius: scale(14),
    padding: scale(14),
    marginBottom: verticalScale(10),
    borderLeftWidth: 4,
    borderLeftColor: theme.colors.primary,
    shadowOpacity: 0.11,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 1 },
    shadowColor: "#669bcc",
  },

  unitHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(10),
    marginBottom: verticalScale(5),
    justifyContent: "space-between",
  },

  unitTypeChip: {
    backgroundColor: theme.colors.primary + "20",
    borderColor: theme.colors.primary,
    marginRight: scale(10),
    height: verticalScale(30),
    paddingHorizontal: scale(8),
    elevation: 0,
  },

  unitTypeText: {
    fontWeight: "700",
    fontSize: moderateScale(13),
    color: theme.colors.primary,
  },

  unitNumber: {
    color: theme.colors.primaryTextColor,
    fontWeight: "700",
    fontSize: moderateScale(16),
  },
  unitInfoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: verticalScale(4),
    borderRadius: scale(8),
    paddingVertical: verticalScale(4),
    marginBottom: verticalScale(2),
    justifyContent: "space-between",
  },

  unitLeasePeriod: {
    color: "#2F4766",
    fontWeight: "600",
    fontSize: moderateScale(13),
  },

  unitRent: {
    color: theme.colors.primary,
    fontWeight: "700",
    fontSize: moderateScale(13),
    marginLeft: scale(4),
  },
  buttonsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: verticalScale(8),
  },
  buttonStyle: {
    borderWidth: scale(1),
    borderColor: theme.colors.primary,
    borderRadius: scale(5),
    width: "auto",
  },
});

export default TenantDetails;
