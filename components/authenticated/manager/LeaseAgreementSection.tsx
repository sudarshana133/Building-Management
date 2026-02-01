import {
  downloadSignedLease,
  getLeaseSigningStatus,
  sendLeaseForSigning,
  syncLeaseStatus,
  uploadLeaseDocument,
  voidLeaseEnvelope,
} from "@/api/docusign";
import {
  LeaseSigningStatus,
  canDownloadSignedLease,
  canResendLease,
  canVoidLease,
} from "@/api/docusign/types";
import LeaseSignatureStatus from "@/components/authenticated/shared/LeaseSignatureStatus";
import ToastHelper from "@/components/ui/Toast";
import { theme } from "@/styles/theme";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import * as DocumentPicker from "expo-document-picker";
import * as Linking from "expo-linking";
import React, { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Button, TextInput } from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

interface LeaseAgreementSectionProps {
  connectionId: string;
  currentStatus?: LeaseSigningStatus | null;
  documentUrl?: string | null;
  onStatusChange?: (status: LeaseSigningStatus) => void;
}

const LeaseAgreementSection: React.FC<LeaseAgreementSectionProps> = ({
  connectionId,
  currentStatus: initialStatus,
  documentUrl: initialDocumentUrl,
  onStatusChange,
}) => {
  const [status, setStatus] = useState<LeaseSigningStatus | null>(
    initialStatus || null,
  );
  const [documentUrl, setDocumentUrl] = useState<string | null>(
    initialDocumentUrl || null,
  );
  const [signedDocumentUrl, setSignedDocumentUrl] = useState<string | null>(
    null,
  );
  const [isLoading, setIsLoading] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [isVoiding, setIsVoiding] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [showVoidDialog, setShowVoidDialog] = useState(false);
  const [voidReason, setVoidReason] = useState("");

  const fetchStatus = useCallback(async () => {
    if (!connectionId) return;

    try {
      setIsLoading(true);
      const response = await getLeaseSigningStatus(connectionId);
      if (response.success && response.data) {
        setStatus(response.data.leaseSigningStatus);
        setDocumentUrl(response.data.leaseDocumentUrl);
        setSignedDocumentUrl(response.data.signedDocumentUrl);
        onStatusChange?.(response.data.leaseSigningStatus!);
      }
    } catch (error) {
      // Status not available, that's ok
      console.log("No lease signing status available");
    } finally {
      setIsLoading(false);
    }
  }, [connectionId, onStatusChange]);

  useEffect(() => {
    fetchStatus();
  }, [fetchStatus]);

  const handleUploadDocument = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: "application/pdf",
        copyToCacheDirectory: true,
      });

      if (result.canceled || !result.assets || result.assets.length === 0) {
        return;
      }

      const file = result.assets[0];

      setIsUploading(true);

      const formData = new FormData();
      formData.append("file", {
        uri: file.uri,
        type: file.mimeType || "application/pdf",
        name: file.name || "lease.pdf",
      } as any);

      const response = await uploadLeaseDocument(connectionId, formData);

      if (response.success && response.data) {
        setDocumentUrl(response.data.leaseDocumentUrl);
        setStatus(response.data.leaseSigningStatus);
        onStatusChange?.(response.data.leaseSigningStatus);
        ToastHelper.success({ title: "Lease document uploaded successfully" });
      }
    } catch (error) {
      ToastHelper.error({
        title:
          error instanceof Error ? error.message : "Failed to upload document",
      });
    } finally {
      setIsUploading(false);
    }
  };

  const handleSendForSigning = async () => {
    Alert.alert(
      "Send for Signing",
      "Are you sure you want to send this lease to the tenant for signing?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Send",
          onPress: async () => {
            try {
              setIsSending(true);
              const response = await sendLeaseForSigning(connectionId);

              if (response.success) {
                setStatus("SENT");
                onStatusChange?.("SENT");
                ToastHelper.success({
                  title: "Lease sent for signing successfully",
                });
              }
            } catch (error) {
              ToastHelper.error({
                title:
                  error instanceof Error
                    ? error.message
                    : "Failed to send lease for signing",
              });
            } finally {
              setIsSending(false);
            }
          },
        },
      ],
    );
  };

  const handleVoidEnvelope = async () => {
    if (!voidReason.trim()) {
      ToastHelper.error({ title: "Please provide a reason for voiding" });
      return;
    }

    try {
      setIsVoiding(true);
      const response = await voidLeaseEnvelope(connectionId, {
        voidReason: voidReason.trim(),
      });

      if (response.success) {
        setStatus("VOIDED");
        onStatusChange?.("VOIDED");
        setShowVoidDialog(false);
        setVoidReason("");
        ToastHelper.success({ title: "Lease envelope voided successfully" });
      }
    } catch (error) {
      ToastHelper.error({
        title:
          error instanceof Error ? error.message : "Failed to void envelope",
      });
    } finally {
      setIsVoiding(false);
    }
  };

  const handleDownloadSigned = async () => {
    try {
      setIsDownloading(true);
      const response = await downloadSignedLease(connectionId);

      if (response.success && response.data) {
        setSignedDocumentUrl(response.data);
        // Open the document in browser/PDF viewer
        await Linking.openURL(response.data);
      }
    } catch (error) {
      ToastHelper.error({
        title:
          error instanceof Error
            ? error.message
            : "Failed to download signed lease",
      });
    } finally {
      setIsDownloading(false);
    }
  };

  const handleViewDocument = async () => {
    const urlToOpen = signedDocumentUrl || documentUrl;
    if (urlToOpen) {
      await Linking.openURL(urlToOpen);
    }
  };

  const handleSyncStatus = async () => {
    try {
      setIsSyncing(true);
      const response = await syncLeaseStatus(connectionId);

      if (response.success && response.data) {
        setStatus(response.data.leaseSigningStatus);
        setDocumentUrl(response.data.leaseDocumentUrl);
        setSignedDocumentUrl(response.data.signedDocumentUrl);
        onStatusChange?.(response.data.leaseSigningStatus!);
        ToastHelper.success({ title: "Status synced from DocuSign" });
      }
    } catch (error) {
      ToastHelper.error({
        title:
          error instanceof Error ? error.message : "Failed to sync status",
      });
    } finally {
      setIsSyncing(false);
    }
  };

  if (isLoading) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <MaterialCommunityIcons
            name="file-document-outline"
            size={moderateScale(24)}
            color={theme.colors.primary}
          />
          <Text style={styles.title}>Lease Agreement</Text>
        </View>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="small" color={theme.colors.primary} />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <MaterialCommunityIcons
          name="file-document-outline"
          size={moderateScale(24)}
          color={theme.colors.primary}
        />
        <Text style={styles.title}>Lease Agreement</Text>
      </View>

      {/* Status Badge */}
      {status && (
        <View style={styles.statusContainer}>
          <View style={styles.statusRow}>
            <LeaseSignatureStatus status={status} />
            {(status === "SENT" || status === "DELIVERED") && (
              <TouchableOpacity
                onPress={handleSyncStatus}
                disabled={isSyncing}
                style={styles.refreshButton}
              >
                {isSyncing ? (
                  <ActivityIndicator size="small" color={theme.colors.primary} />
                ) : (
                  <MaterialCommunityIcons
                    name="refresh"
                    size={moderateScale(20)}
                    color={theme.colors.primary}
                  />
                )}
              </TouchableOpacity>
            )}
          </View>
        </View>
      )}

      {/* Document Preview */}
      {documentUrl && (
        <TouchableOpacity
          style={styles.documentPreview}
          onPress={handleViewDocument}
        >
          <MaterialCommunityIcons
            name="file-pdf-box"
            size={moderateScale(40)}
            color="#EF4444"
          />
          <View style={styles.documentInfo}>
            <Text style={styles.documentName}>Lease Document</Text>
            <Text style={styles.documentHint}>Tap to view</Text>
          </View>
          <MaterialCommunityIcons
            name="open-in-new"
            size={moderateScale(20)}
            color="#6B7280"
          />
        </TouchableOpacity>
      )}

      {/* Action Buttons */}
      <View style={styles.actionContainer}>
        {/* No document - Show upload button */}
        {!documentUrl && (
          <Button
            mode="outlined"
            icon="upload"
            onPress={handleUploadDocument}
            loading={isUploading}
            disabled={isUploading}
            style={styles.actionButton}
            labelStyle={styles.actionButtonLabel}
          >
            Upload Lease PDF
          </Button>
        )}

        {/* Document uploaded, not sent - Show send button */}
        {documentUrl && canResendLease(status) && (
          <>
            <Button
              mode="contained"
              icon="send"
              onPress={handleSendForSigning}
              loading={isSending}
              disabled={isSending}
              style={[styles.actionButton, styles.primaryButton]}
              labelStyle={styles.primaryButtonLabel}
            >
              Send for Signing
            </Button>
            <Button
              mode="outlined"
              icon="upload"
              onPress={handleUploadDocument}
              loading={isUploading}
              disabled={isUploading}
              style={styles.actionButton}
              labelStyle={styles.actionButtonLabel}
            >
              Replace Document
            </Button>
          </>
        )}

        {/* Sent or Delivered - Show void option */}
        {canVoidLease(status) && (
          <Button
            mode="outlined"
            icon="cancel"
            onPress={() => setShowVoidDialog(true)}
            style={[styles.actionButton, styles.voidButton]}
            labelStyle={styles.voidButtonLabel}
          >
            Void Envelope
          </Button>
        )}

        {/* Signed - Show download button */}
        {canDownloadSignedLease(status) && (
          <Button
            mode="contained"
            icon="download"
            onPress={handleDownloadSigned}
            loading={isDownloading}
            disabled={isDownloading}
            style={[styles.actionButton, styles.successButton]}
            labelStyle={styles.primaryButtonLabel}
          >
            Download Signed Lease
          </Button>
        )}
      </View>

      {/* Void Dialog */}
      {showVoidDialog && (
        <View style={styles.dialogOverlay}>
          <View style={styles.dialog}>
            <Text style={styles.dialogTitle}>Void Lease Envelope</Text>
            <Text style={styles.dialogDescription}>
              Please provide a reason for voiding this envelope. This action
              cannot be undone.
            </Text>
            <TextInput
              label="Void Reason"
              value={voidReason}
              onChangeText={setVoidReason}
              multiline
              numberOfLines={3}
              style={styles.voidReasonInput}
              theme={{
                colors: {
                  primary: theme.colors.primary,
                },
              }}
            />
            <View style={styles.dialogActions}>
              <Button
                mode="outlined"
                onPress={() => {
                  setShowVoidDialog(false);
                  setVoidReason("");
                }}
                style={styles.dialogButton}
              >
                Cancel
              </Button>
              <Button
                mode="contained"
                onPress={handleVoidEnvelope}
                loading={isVoiding}
                disabled={isVoiding || !voidReason.trim()}
                style={[styles.dialogButton, styles.voidConfirmButton]}
                labelStyle={styles.voidConfirmButtonLabel}
              >
                Void
              </Button>
            </View>
          </View>
        </View>
      )}
    </View>
  );
};

export default LeaseAgreementSection;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#F9FAFB",
    borderRadius: moderateScale(12),
    padding: scale(16),
    marginBottom: verticalScale(24),
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: verticalScale(16),
  },
  title: {
    fontSize: moderateScale(16),
    fontWeight: "600",
    color: "#1F2937",
    marginLeft: scale(8),
  },
  loadingContainer: {
    padding: verticalScale(20),
    alignItems: "center",
  },
  statusContainer: {
    marginBottom: verticalScale(16),
  },
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  refreshButton: {
    padding: scale(8),
    borderRadius: moderateScale(20),
    backgroundColor: "#F3F4F6",
  },
  documentPreview: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: moderateScale(8),
    padding: scale(12),
    marginBottom: verticalScale(16),
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  documentInfo: {
    flex: 1,
    marginLeft: scale(12),
  },
  documentName: {
    fontSize: moderateScale(14),
    fontWeight: "500",
    color: "#1F2937",
  },
  documentHint: {
    fontSize: moderateScale(12),
    color: "#6B7280",
    marginTop: verticalScale(2),
  },
  actionContainer: {
    gap: verticalScale(12),
  },
  actionButton: {
    borderRadius: moderateScale(8),
  },
  actionButtonLabel: {
    fontSize: moderateScale(14),
    fontWeight: "600",
  },
  primaryButton: {
    backgroundColor: theme.colors.primary,
  },
  primaryButtonLabel: {
    color: "#FFFFFF",
    fontSize: moderateScale(14),
    fontWeight: "600",
  },
  successButton: {
    backgroundColor: "#10B981",
  },
  voidButton: {
    borderColor: "#EF4444",
  },
  voidButtonLabel: {
    color: "#EF4444",
  },
  dialogOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  dialog: {
    backgroundColor: "#FFFFFF",
    borderRadius: moderateScale(12),
    padding: scale(20),
    width: "90%",
    maxWidth: 400,
  },
  dialogTitle: {
    fontSize: moderateScale(18),
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: verticalScale(8),
  },
  dialogDescription: {
    fontSize: moderateScale(14),
    color: "#6B7280",
    marginBottom: verticalScale(16),
  },
  voidReasonInput: {
    backgroundColor: "#FFFFFF",
    marginBottom: verticalScale(16),
  },
  dialogActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: scale(12),
  },
  dialogButton: {
    minWidth: scale(80),
  },
  voidConfirmButton: {
    backgroundColor: "#EF4444",
  },
  voidConfirmButtonLabel: {
    color: "#FFFFFF",
  },
});
