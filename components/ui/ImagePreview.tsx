import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { Image, Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { scale } from "react-native-size-matters";

interface ImagePreviewProps {
  visible: boolean; // Whether the modal/lightbox is shown
  imageUri: string | null; // URI of the image to preview
  onClose: () => void; // Callback to close the preview
}

const ImagePreview = ({ visible, imageUri, onClose }: ImagePreviewProps) => (
  <Modal
    visible={visible}
    transparent={true}
    animationType="fade"
    onRequestClose={onClose}
  >
    <View style={styles.previewBackdrop}>
      {imageUri ? (
        <Image
          source={{ uri: imageUri }}
          style={styles.previewImage}
          resizeMode="contain"
        />
      ) : (
        // Optionally render a placeholder if imageUri is null
        <View style={styles.previewPlaceholder}>
          <Text>No Image</Text>
        </View>
      )}
      <TouchableOpacity style={styles.closeButton} onPress={onClose}>
        <MaterialCommunityIcons name="close" size={scale(32)} color="#fff" />
      </TouchableOpacity>
    </View>
  </Modal>
);

const styles = StyleSheet.create({
  previewBackdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.85)",
    justifyContent: "center",
    alignItems: "center",
  },
  previewImage: {
    width: "90%",
    height: "70%",
    borderRadius: scale(10),
  },
  closeButton: {
    position: "absolute",
    top: scale(40),
    right: scale(24),
    zIndex: 10,
  },
  previewPlaceholder: {
    width: "90%",
    height: "70%",
    borderRadius: scale(10),
    backgroundColor: "#F5F6FA",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#E0E3EB",
  },
});

export default ImagePreview;
