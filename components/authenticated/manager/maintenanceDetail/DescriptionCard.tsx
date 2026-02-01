import { theme } from "@/styles/theme";
import React from "react";
import { StyleSheet } from "react-native";
import { Card, Text } from "react-native-paper";
import { moderateScale, scale } from "react-native-size-matters";

interface Props {
  description: string;
}

export const DescriptionCard: React.FC<Props> = ({ description }) => {
  return (
    <>
      <Card.Title title="Description" titleStyle={styles.cardTitle} />
      <Card style={styles.card} mode="elevated">
        <Card.Content>
          <Text variant="bodyMedium" style={styles.description}>
            {description}
          </Text>
        </Card.Content>
      </Card>
    </>
  );
};

const styles = StyleSheet.create({
  card: {
    marginHorizontal: scale(16),
    marginBottom: scale(12),
    backgroundColor: "#fff",
    elevation: 2,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  cardTitle: {
    fontSize: moderateScale(18),
    fontWeight: "600",
    color: theme.colors.primary,
    marginTop: scale(8),
  },
  description: {
    color: "#2c3e50",
    lineHeight: moderateScale(22),
    fontSize: moderateScale(14),
  },
});
