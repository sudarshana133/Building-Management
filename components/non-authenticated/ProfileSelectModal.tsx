import ToastHelper from "@/components/ui/Toast";
import { theme } from "@/styles/theme";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import React, { useState } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { scale } from "react-native-size-matters";

interface ProfileSelectModalProps {
  onClose: () => void;
  setSelectedImage: (image: string) => void;
}

const ProfileSelectModal = ({
  onClose,
  setSelectedImage,
}: ProfileSelectModalProps) => {
  const [isLoading, setIsLoading] = useState(false);

  const handlePickGallery = async () => {
    try {
      setIsLoading(true);
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: "images",
        allowsEditing: true,
        quality: 1,
      });
      if (!result.canceled && result.assets && result.assets.length > 0) {
        setSelectedImage(result.assets[0].uri);
        onClose();
      }
    } catch {
      ToastHelper.error({ title: "Could not open gallery." });
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpenCamera = async (cameraType: "front" | "back" = "front") => {
    setIsLoading(true);
    try {
      const permissionResult =
        await ImagePicker.requestCameraPermissionsAsync();

      if (!permissionResult.granted) {
        if (!permissionResult.canAskAgain) {
          ToastHelper.error({
            title: "Please enable camera permission in settings.",
          });
        } else {
          ToastHelper.error({ title: "Camera permission required." });
        }
        setIsLoading(false);
        return;
      }

      const pickerCameraType =
        cameraType === "front"
          ? ImagePicker.CameraType.front
          : ImagePicker.CameraType.back;

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: "images", // string, as required in new API
        allowsEditing: true,
        quality: 1,
        cameraType: pickerCameraType,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        setSelectedImage(result.assets[0].uri);
        onClose();
      }
    } catch {
      ToastHelper.error({ title: "Could not open camera." });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.modalContainer}>
      <View style={styles.backdrop} />
      <View style={styles.sheet}>
        <Pressable onPress={onClose}>
          <MaterialCommunityIcons
            name="chevron-down"
            size={25}
            color={theme.colors.primary}
          />
        </Pressable>
        <Text style={styles.title}>Upload Picture</Text>
        <TouchableOpacity
          style={styles.option}
          onPress={handlePickGallery}
          disabled={isLoading}
        >
          <MaterialCommunityIcons
            name="image-outline"
            size={25}
            color={theme.colors.primary}
          />
          <Text style={styles.optionText}>Choose photo from Gallery</Text>
        </TouchableOpacity>
        <View style={styles.divider} />
        <TouchableOpacity
          style={styles.option}
          onPress={() => handleOpenCamera("front")}
          disabled={isLoading}
        >
          <MaterialCommunityIcons
            name="camera-outline"
            size={25}
            color={theme.colors.primary}
          />
          <Text style={styles.optionText}>Take Photo</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ProfileSelectModal;

const styles = StyleSheet.create({
  modalContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    top: 0,
    justifyContent: "flex-end",
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(18, 24, 40, 0.12)", // light overlay
  },
  sheet: {
    backgroundColor: "#fff",
    borderTopLeftRadius: scale(28),
    borderTopRightRadius: scale(28),
    paddingHorizontal: scale(28),
    paddingTop: scale(18),
    paddingBottom: scale(32),
    alignItems: "center",
  },
  title: {
    fontSize: scale(18),
    fontWeight: "700",
    color: theme.colors.primary,
    marginBottom: 18,
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: scale(20),
    paddingHorizontal: scale(8),
    width: "100%",
  },
  optionText: {
    marginLeft: scale(14),
    fontSize: scale(16),
    color: theme.colors.primaryTextColor,
    fontWeight: "500",
  },
  divider: {
    width: "100%",
    height: 1,
    backgroundColor: "#DFE1F0",
    marginVertical: scale(2),
  },
});
