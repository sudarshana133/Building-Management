import { theme } from "@/styles/theme";
import { STATUS } from "@/types/shared/maintenance";
import { capitilizeFirstWord } from "@/utils/word";
import React, { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import {
  Button,
  Card,
  IconButton,
  Modal,
  Portal,
  Text,
  TextInput,
} from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

interface MaintenanceNotesModalProps {
  status: STATUS | null;
  isModalOpen: boolean;
  setIsModalOpen: (isOpen: boolean) => void;
  onSubmit?: (newStatus: STATUS | null, notes: string) => void;
  loading?: boolean;
}

const MaintenanceNotesModal = ({
  status,
  isModalOpen,
  setIsModalOpen,
  onSubmit,
  loading = false,
}: MaintenanceNotesModalProps) => {
  const [notes, setNotes] = useState("");
  const [newStatus, setNewStatus] = useState<STATUS | null>(status);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (isModalOpen) {
      setNotes("");
      setErrorMsg(null);
      setNewStatus(status);
    }
  }, [isModalOpen, status]);

  const handleUpdate = () => {
    if (notes.trim().length === 0) {
      setErrorMsg("Notes are required.");
      return;
    }
    setErrorMsg(null);
    onSubmit?.(newStatus, notes);
  };

  const handleClose = () => {
    if (!loading) {
      setIsModalOpen(false);
    }
  };

  if (!status) {
    return null;
  }

  return (
    <Portal>
      <Modal
        visible={isModalOpen}
        onDismiss={handleClose}
        contentContainerStyle={styles.modalContainer}
      >
        <Card style={styles.card}>
          <Card.Content style={styles.content}>
            {/* Header with close button */}
            <View style={styles.headerRow}>
              <Text variant="titleLarge" style={styles.title}>
                Update Status & Add Notes
              </Text>
              <IconButton
                icon="close"
                size={24}
                onPress={handleClose}
                disabled={loading}
                style={styles.closeButton}
              />
            </View>

            {/* Status Section */}
            <View style={styles.section}>
              <Text style={styles.label}>New Status</Text>
              <TextInput
                value={
                  newStatus
                    ? capitilizeFirstWord(newStatus.replace("_", " "))
                    : ""
                }
                mode="outlined"
                editable={false}
                style={styles.statusInput}
                contentStyle={styles.inputContent}
                outlineStyle={styles.inputOutline}
              />
            </View>

            {/* Notes Section */}
            <View style={styles.section}>
              <Text style={styles.label}>Notes (Required)</Text>
              <TextInput
                value={notes}
                onChangeText={setNotes}
                mode="outlined"
                multiline
                numberOfLines={4}
                textAlignVertical="top"
                style={styles.notesInput}
                contentStyle={styles.notesInputContent}
                outlineStyle={styles.inputOutline}
                placeholder="Type your notes..."
                editable={!loading}
                placeholderTextColor="#9CA3AF"
              />
            </View>

            {/* Error Message */}
            {errorMsg && <Text style={styles.errorText}>{errorMsg}</Text>}
          </Card.Content>

          {/* Action Buttons */}
          <Card.Actions style={styles.actions}>
            <Button
              mode="outlined"
              onPress={handleClose}
              disabled={loading}
              style={[styles.button, styles.cancelButton]}
              labelStyle={styles.cancelButtonText}
            >
              Cancel
            </Button>
            <Button
              mode="contained"
              onPress={handleUpdate}
              disabled={loading || notes.trim().length === 0}
              loading={loading}
              style={[styles.button, styles.submitButton]}
              labelStyle={styles.submitButtonText}
            >
              Update
            </Button>
          </Card.Actions>
        </Card>
      </Modal>
    </Portal>
  );
};

export default MaintenanceNotesModal;

const styles = StyleSheet.create({
  modalContainer: {
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: scale(20),
  },
  card: {
    backgroundColor: "white",
    borderRadius: moderateScale(18),
    minWidth: scale(320),
    maxWidth: scale(400),
    width: "90%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.16,
    shadowRadius: 20,
    elevation: 16,
  },
  content: {
    paddingTop: verticalScale(24),
    paddingBottom: verticalScale(8),
    paddingHorizontal: scale(24),
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: verticalScale(20),
  },
  title: {
    fontSize: moderateScale(19),
    fontWeight: "600",
    color: "#2E3A47",
    flex: 1,
    textAlign: "center",
    paddingRight: scale(24), // Compensate for close button
  },
  closeButton: {
    margin: 0,
    position: "absolute",
    right: -scale(8),
    top: -verticalScale(8),
  },
  section: {
    marginBottom: verticalScale(16),
  },
  label: {
    fontSize: moderateScale(15),
    fontWeight: "500",
    color: "#374151",
    marginBottom: verticalScale(8),
  },
  statusInput: {
    backgroundColor: "#F9FAFB",
  },
  inputContent: {
    fontSize: moderateScale(16),
    color: "#6B7280",
  },
  inputOutline: {
    borderColor: "#E5E7EB",
    borderWidth: 1,
  },
  notesInput: {
    backgroundColor: "#F9FAFB",
    minHeight: verticalScale(100),
    maxHeight: verticalScale(140),
  },
  notesInputContent: {
    fontSize: moderateScale(16),
    color: "#374151",
    paddingTop: verticalScale(12),
  },
  errorText: {
    color: "#EF4444",
    fontSize: moderateScale(14),
    marginTop: verticalScale(-8),
    marginBottom: verticalScale(8),
  },
  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: scale(24),
    paddingBottom: verticalScale(24),
    paddingTop: verticalScale(8),
    gap: scale(12),
  },
  button: {
    flex: 1,
    borderRadius: moderateScale(8),
  },
  cancelButton: {
    borderColor: "#D1D5DB",
    backgroundColor: "transparent",
  },
  cancelButtonText: {
    color: "#6B7280",
    fontWeight: "500",
    fontSize: moderateScale(16),
  },
  submitButton: {
    backgroundColor: theme.colors.primary,
  },
  submitButtonText: {
    color: "white",
    fontWeight: "600",
    fontSize: moderateScale(16),
  },
});
