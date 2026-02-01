import {
  getTenantLeaseSigningUrlForConnection,
  getTenantLeaseStatus,
  syncLeaseStatus,
} from "@/api/docusign";
import { LeaseSigningStatusResponse } from "@/api/docusign/types";
import { theme } from "@/styles/theme";
import * as WebBrowser from "expo-web-browser";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { scale } from "react-native-size-matters";

interface LeaseSigningActionProps {
  connectionId: string;
}

const LeaseSigningAction: React.FC<LeaseSigningActionProps> = ({
  connectionId,
}) => {
  const [status, setStatus] = useState<LeaseSigningStatusResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [signing, setSigning] = useState(false);

  const fetchStatus = async () => {
    try {
      setLoading(true);
      const res = await getTenantLeaseStatus();
      // Only set status if the connectionId matches the one for this page
      if (res && res.data && res.data.connectionId === connectionId) {
        setStatus(res);
      } else {
        setStatus(null); // Or handle mismatch if necessary
      }
    } catch (error) {
      console.log("Error fetching lease status:", error);
      // Suppress error as this might just mean no active signing for this lease
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStatus();
  }, [connectionId]);

  const handleSignLease = async () => {
    try {
      setSigning(true);
      // Generate a return URL for the app
      // Using a standard scheme or universal link if configured, fallback to simple string usage in expo-web-browser
      const returnUrl = "bms-app://signing-complete";

      const res = await getTenantLeaseSigningUrlForConnection(connectionId, {
        returnUrl,
      });

      if (res.data && res.data.signingUrl) {
        const result = await WebBrowser.openBrowserAsync(res.data.signingUrl);

        // After browser closes, sync status from DocuSign
        // This ensures we get the latest status even if webhook isn't configured
        try {
          console.log("Syncing lease status from DocuSign...");
          await syncLeaseStatus(connectionId);
          console.log("Lease status synced successfully");
        } catch (syncError) {
          console.log("Failed to sync status (webhook may handle it):", syncError);
        }

        // Refresh local status
        fetchStatus();
      } else {
        Alert.alert("Error", "Could not generate signing URL");
      }
    } catch (error: any) {
      Alert.alert("Error", error.message || "Failed to start signing process");
    } finally {
      setSigning(false);
    }
  };

  if (loading) {
    return <ActivityIndicator size="small" color={theme.colors.primary} />;
  }

  if (!status || !status.data) {
    return null;
  }

  const { leaseSigningStatus } = status.data;

  if (leaseSigningStatus === "SIGNED") {
    return (
      <View style={styles.container}>
        <View style={styles.signedBadge}>
          <Text style={styles.signedText}>✓ Lease Signed</Text>
        </View>
      </View>
    );
  }

  if (leaseSigningStatus === "SENT" || leaseSigningStatus === "DELIVERED") {
    return (
      <View style={styles.container}>
        <View style={styles.infoContainer}>
          <Text style={styles.infoText}>
            Your lease agreement is ready for signature.
          </Text>
        </View>
        <TouchableOpacity
          style={styles.signButton}
          onPress={handleSignLease}
          disabled={signing}
        >
          {signing ? (
            <ActivityIndicator color="white" size="small" />
          ) : (
            <Text style={styles.signButtonText}>Sign Lease Now</Text>
          )}
        </TouchableOpacity>
      </View>
    );
  }

  return null;
};

const styles = StyleSheet.create({
  container: {
    marginVertical: scale(10),
    padding: scale(16),
    backgroundColor: "#fff",
    borderRadius: scale(12),
    borderWidth: 1,
    borderColor: "#e0e0e0",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    alignItems: "center",
    marginHorizontal: scale(15),
  },
  infoContainer: {
    marginBottom: scale(12),
  },
  infoText: {
    fontSize: scale(14),
    color: "#4a5568",
    textAlign: "center",
  },
  signButton: {
    backgroundColor: theme.colors.primary,
    paddingVertical: scale(12),
    paddingHorizontal: scale(24),
    borderRadius: scale(8),
    width: "100%",
    alignItems: "center",
  },
  signButtonText: {
    color: "#fff",
    fontSize: scale(16),
    fontWeight: "600",
  },
  signedBadge: {
    backgroundColor: "#d1fae5",
    paddingVertical: scale(8),
    paddingHorizontal: scale(16),
    borderRadius: scale(20),
    borderWidth: 1,
    borderColor: "#059669",
  },
  signedText: {
    color: "#059669",
    fontSize: scale(14),
    fontWeight: "600",
  },
});

export default LeaseSigningAction;
