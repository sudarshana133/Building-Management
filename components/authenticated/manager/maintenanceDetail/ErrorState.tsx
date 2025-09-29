import { theme } from "@/styles/theme";
import React from "react";
import { StyleSheet, View } from "react-native";
import { Button, List, Text } from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

interface Props {
  error: string;
  onRetry: () => void;
}

export const ErrorState: React.FC<Props> = ({ error, onRetry }) => {
  return (
    <View style={styles.errorContainer}>
      <List.Icon icon="alert-circle" color="#F44336" />
      <Text variant="headlineSmall" style={styles.errorTitle}>
        Something went wrong
      </Text>
      <Text variant="bodyMedium" style={styles.errorMessage}>
        {error}
      </Text>
      <Button
        buttonColor={theme.colors.primary}
        textColor="#fff"
        mode="outlined"
        onPress={onRetry}
        style={styles.retryButtonStyle}
        icon="refresh"
      >
        Try again
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: scale(32),
  },
  errorTitle: {
    color: "#2c3e50",
    fontWeight: "bold",
    marginTop: verticalScale(16),
    marginBottom: verticalScale(8),
    textAlign: "center",
    fontSize: moderateScale(18),
  },
  errorMessage: {
    color: "#666",
    textAlign: "center",
    marginBottom: verticalScale(24),
    lineHeight: moderateScale(20),
    fontSize: moderateScale(14),
  },
  retryButtonStyle: {
    marginTop: verticalScale(16),
  },
});
