import { theme } from "@/styles/theme";
import React from "react";
import { StyleSheet } from "react-native";
import { Button, Card, Modal, Portal, Text } from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

export interface CustomModalProps {
  visible: boolean;
  title: string;
  description: string;
  cancelText?: string;
  confirmText?: string;
  onCancel: () => void;
  onConfirm: () => void;
  onDismiss?: () => void;
}

const CustomModal: React.FC<CustomModalProps> = ({
  visible,
  title,
  description,
  cancelText = "Cancel",
  confirmText = "OK",
  onCancel,
  onConfirm,
  onDismiss,
}) => {
  return (
    <Portal>
      <Modal
        visible={visible}
        onDismiss={onDismiss || onCancel}
        contentContainerStyle={styles.modalContainer}
      >
        <Card style={styles.card}>
          <Card.Content style={styles.content}>
            <Text variant="titleLarge" style={styles.title}>
              {title}
            </Text>
            <Text variant="bodyMedium" style={styles.description}>
              {description}
            </Text>
          </Card.Content>

          <Card.Actions style={styles.actions}>
            <Button
              mode="contained"
              onPress={onCancel}
              style={[styles.button, styles.cancelButton]}
              labelStyle={styles.cancelButtonText}
            >
              {cancelText}
            </Button>
            <Button
              mode="elevated"
              onPress={onConfirm}
              style={[styles.button, styles.confirmButton]}
              labelStyle={styles.confirmButtonText}
            >
              {confirmText}
            </Button>
          </Card.Actions>
        </Card>
      </Modal>
    </Portal>
  );
};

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
    borderRadius: moderateScale(12),
    minWidth: scale(300),
    maxWidth: scale(400),
  },
  content: {
    paddingTop: verticalScale(24),
    paddingBottom: verticalScale(16),
    paddingHorizontal: scale(24),
    alignItems: "center",
  },
  title: {
    fontSize: moderateScale(20),
    fontWeight: "600",
    color: "#2E3A47",
    marginBottom: verticalScale(12),
    textAlign: "center",
  },
  description: {
    fontSize: moderateScale(16),
    color: "#6B7280",
    textAlign: "left",
    lineHeight: verticalScale(24),
  },
  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: scale(24),
    paddingBottom: verticalScale(24),
    gap: scale(12),
  },
  button: {
    flex: 1,
    borderRadius: moderateScale(8),
  },
  cancelButton: {
    backgroundColor: theme.colors.primary,
  },
  cancelButtonText: {
    color: "white",
    fontWeight: "600",
  },
  confirmButton: {
    borderColor: "#D1D5DB",
    backgroundColor: "#F3F4F6",
  },
  confirmButtonText: {
    color: theme.colors.primary,
    fontWeight: "600",
  },
});

export default CustomModal;
