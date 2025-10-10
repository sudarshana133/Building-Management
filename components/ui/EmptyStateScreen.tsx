import { theme } from "@/styles/theme";
import React from "react";
import { Image, StyleSheet, View } from "react-native";
import { Button, Text } from "react-native-paper";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

interface EmptyStateScreenProps {
  image: string | number;
  title: string;
  subtitle: string;
  isButtonRequired?: boolean;
  onPress?: () => void;
  buttonTitle?: string;
}

const EmptyStateScreen: React.FC<EmptyStateScreenProps> = ({
  image,
  title,
  subtitle,
  isButtonRequired,
  onPress,
  buttonTitle,
}) => {
  return (
    <View style={styles.container}>
      {/* Image */}
      <Image
        source={typeof image === "string" ? { uri: image } : image}
        style={styles.image}
        resizeMode="contain"
      />

      {/* Title */}
      <Text variant="titleMedium" style={styles.title}>
        {title}
      </Text>
      {/* Subtitle */}
      <Text variant="bodyMedium" style={styles.subtitle}>
        {subtitle}
      </Text>
      {isButtonRequired && (
        <Button
          contentStyle={{
            backgroundColor: theme.colors.primary,
            paddingHorizontal: scale(50),
            paddingVertical: verticalScale(4),
          }}
          labelStyle={{ color: "white" }}
          onPress={onPress}
          rippleColor={theme.colors.inversePrimary}
        >
          {buttonTitle ? buttonTitle : "Retry"}
        </Button>
      )}
    </View>
  );
};

export default EmptyStateScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: scale(32),
    backgroundColor: "transparent",
  },
  image: {
    width: scale(140),
    height: scale(140),
    marginBottom: verticalScale(24),
  },
  title: {
    fontSize: moderateScale(20),
    fontWeight: "700",
    color: "#2563eb",
    textAlign: "center",
    marginBottom: verticalScale(8),
  },
  subtitle: {
    fontSize: moderateScale(15),
    color: "#6b7280",
    textAlign: "center",
    lineHeight: verticalScale(22),
    marginBottom: verticalScale(8),
  },
});
