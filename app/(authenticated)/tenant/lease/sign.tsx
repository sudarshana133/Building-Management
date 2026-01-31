import { getTenantLeaseSigningUrlForConnection } from "@/api/docusign";
import { DocuSignSigningEvent } from "@/api/docusign/types";
import DocuSignWebView from "@/components/authenticated/tenant/DocuSignWebView";
import ToastHelper from "@/components/ui/Toast";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import * as Linking from "expo-linking";
import { router, useLocalSearchParams } from "expo-router";
import React, { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

const LeaseSignScreen = () => {
  const { connectionId } = useLocalSearchParams<{ connectionId: string }>();
  const [signingUrl, setSigningUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Generate the return URL for DocuSign to redirect back
  const returnUrl = Linking.createURL("tenant/lease/sign-complete");

  const fetchSigningUrl = useCallback(async () => {
    if (!connectionId) {
      setError("No lease connection ID provided");
      setIsLoading(false);
      return;
    }

    try {
      setIsLoading(true);
      setError(null);

      const response = await getTenantLeaseSigningUrlForConnection(
        connectionId,
        { returnUrl }
      );

      if (response.success && response.data) {
        setSigningUrl(response.data.signingUrl);
      } else {
        setError("Failed to get signing URL");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setIsLoading(false);
    }
  }, [connectionId, returnUrl]);

  useEffect(() => {
    fetchSigningUrl();
  }, [fetchSigningUrl]);

  const handleSigningComplete = useCallback((event: DocuSignSigningEvent) => {
    switch (event) {
      case "signing_complete":
        ToastHelper.success({
          title: "Lease signed successfully!",
        });
        router.replace("/(authenticated)/tenant/(tabs)/lease");
        break;

      case "decline":
        ToastHelper.info({
          title: "You declined to sign the lease",
        });
        router.back();
        break;

      case "cancel":
        ToastHelper.info({
          title: "Signing cancelled",
        });
        router.back();
        break;

      case "session_timeout":
      case "ttl_expired":
        ToastHelper.error({
          title: "Session expired. Please try again.",
        });
        router.back();
        break;

      case "exception":
        ToastHelper.error({
          title: "An error occurred during signing",
        });
        router.back();
        break;

      default:
        router.back();
        break;
    }
  }, []);

  const handleError = useCallback((errorMessage: string) => {
    setError(errorMessage);
  }, []);

  const handleCancel = useCallback(() => {
    router.back();
  }, []);

  const handleRetry = useCallback(() => {
    fetchSigningUrl();
  }, [fetchSigningUrl]);

  if (isLoading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#2F61D5" />
        <Text style={styles.loadingText}>Preparing your lease...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centerContainer}>
        <MaterialCommunityIcons
          name="alert-circle-outline"
          size={moderateScale(64)}
          color="#EF4444"
        />
        <Text style={styles.errorTitle}>Unable to Load</Text>
        <Text style={styles.errorDescription}>{error}</Text>
        <View style={styles.errorActions}>
          <TouchableOpacity style={styles.retryButton} onPress={handleRetry}>
            <Text style={styles.retryButtonText}>Try Again</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.cancelButton} onPress={handleCancel}>
            <Text style={styles.cancelButtonText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  if (!signingUrl) {
    return (
      <View style={styles.centerContainer}>
        <MaterialCommunityIcons
          name="file-document-remove-outline"
          size={moderateScale(64)}
          color="#6B7280"
        />
        <Text style={styles.errorTitle}>No Lease to Sign</Text>
        <Text style={styles.errorDescription}>
          There is no lease document pending your signature.
        </Text>
        <TouchableOpacity style={styles.cancelButton} onPress={handleCancel}>
          <Text style={styles.cancelButtonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <DocuSignWebView
        signingUrl={signingUrl}
        returnUrl={returnUrl}
        onSigningComplete={handleSigningComplete}
        onError={handleError}
        onCancel={handleCancel}
      />
    </View>
  );
};

export default LeaseSignScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: scale(24),
    backgroundColor: "#F9FAFB",
  },
  loadingText: {
    marginTop: verticalScale(16),
    fontSize: moderateScale(16),
    color: "#6B7280",
  },
  errorTitle: {
    fontSize: moderateScale(20),
    fontWeight: "600",
    color: "#1F2937",
    marginTop: verticalScale(16),
    marginBottom: verticalScale(8),
  },
  errorDescription: {
    fontSize: moderateScale(14),
    color: "#6B7280",
    textAlign: "center",
    marginBottom: verticalScale(24),
    paddingHorizontal: scale(20),
  },
  errorActions: {
    flexDirection: "row",
    gap: scale(16),
  },
  retryButton: {
    backgroundColor: "#2F61D5",
    paddingHorizontal: scale(24),
    paddingVertical: verticalScale(12),
    borderRadius: moderateScale(8),
  },
  retryButtonText: {
    color: "#FFFFFF",
    fontSize: moderateScale(14),
    fontWeight: "600",
  },
  cancelButton: {
    backgroundColor: "#F3F4F6",
    paddingHorizontal: scale(24),
    paddingVertical: verticalScale(12),
    borderRadius: moderateScale(8),
  },
  cancelButtonText: {
    color: "#6B7280",
    fontSize: moderateScale(14),
    fontWeight: "600",
  },
});
