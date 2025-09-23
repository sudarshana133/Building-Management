import { uploadImage } from "@/api/images/image";
import { theme } from "@/styles/theme";
import { getMimeType } from "@/utils/image";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import {
  Image,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Button } from "react-native-paper";
import { scale } from "react-native-size-matters";
import ToastHelper from "./Toast";

const IMAGE_SIZE = scale(100);
const IMAGE_MARGIN = scale(8);

interface ImageUploaderProps {
  photoUrls: string[];
  setPhotoUrls: React.Dispatch<React.SetStateAction<string[]>>;
  fileType:
    | "PROFILE_IMAGE"
    | "MAINTENANCE_IMAGE"
    | "DOCUMENT"
    | "PROPERTY_IMAGE"
    | "PROPERTY_DOCUMENT";
}

const ImageUploader = ({
  photoUrls,
  setPhotoUrls,
  fileType,
}: ImageUploaderProps) => {
  const [selectedPhotos, setSelectedPhotos] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleAddPhotos = async () => {
    setIsLoading(true);
    let pickedImage: ImagePicker.ImagePickerAsset | null = null;

    try {
      pickedImage = await pickImage();
      if (!pickedImage) {
        throw new Error("Failed to pick image");
      }

      // Add to UI immediately (only once!)
      setSelectedPhotos([...selectedPhotos, pickedImage.uri]);
      const formData = new FormData();

      // Get file extension and create proper filename
      const uriParts = pickedImage.uri.split(".");
      const fileExtension = uriParts[uriParts.length - 1] || "jpg";
      const fileName =
        pickedImage.fileName || `image_${Date.now()}.${fileExtension}`;

      // Create proper MIME type for Android compatibility
      const mimeType = getMimeType(pickedImage.uri);

      console.log("File details:", {
        uri: pickedImage.uri,
        fileName: fileName,
        mimeType: mimeType,
        platform: Platform.OS,
      });

      formData.append("file", {
        uri: pickedImage.uri,
        type: mimeType,
        name: fileName,
      } as any);

      formData.append(
        "uploadRequest",
        JSON.stringify({
          fileType: fileType,
          description:
            fileType === "MAINTENANCE_IMAGE" ? "Maintenance Image" : "Image",
        })
      );

      console.log("Uploading with FormData...");
      const response = await uploadImage(formData);
      setPhotoUrls([...photoUrls, response.data.fileUrl]);
      console.log("Upload successful:", response);
    } catch (error) {
      console.error("Upload error:", error);

      if (pickedImage) {
        setSelectedPhotos((prev) =>
          prev.filter((url) => url !== pickedImage!.uri)
        );
      }
      ToastHelper.error({
        title: "Failed to upload image. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const pickImage = async (): Promise<ImagePicker.ImagePickerAsset | null> => {
    try {
      let result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsEditing: false,
        aspect: [4, 3],
        quality: 1,
        allowsMultipleSelection: false,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        return result.assets[0];
      }
      return null;
    } catch (error) {
      console.error("Error picking image:", error);
      throw new Error("Failed to pick image");
    }
  };

  const removePhoto = (index: number) => {
    const newUrls = selectedPhotos.filter((_, i) => i !== index);
    setSelectedPhotos(newUrls);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={handleAddPhotos} style={styles.iconButton}>
        <MaterialCommunityIcons
          name="camera"
          size={scale(32)}
          color={theme.colors.secondaryTextColor}
        />
      </TouchableOpacity>
      <Text style={styles.text}>Add Photos to help explain the issue</Text>
      <Button
        icon="plus"
        mode="contained"
        onPress={handleAddPhotos}
        style={styles.button}
        contentStyle={styles.buttonContent}
        buttonColor="white"
        textColor={theme.colors.primary}
        disabled={isLoading}
        loading={isLoading}
      >
        {isLoading ? "Uploading..." : "Add Photos"}
      </Button>
      {selectedPhotos.length > 0 && (
        <View style={styles.photoRow}>
          {selectedPhotos.map((url, index) => (
            <View style={styles.photoWrapper} key={index}>
              <Image source={{ uri: url }} style={styles.photo} />
              <TouchableOpacity
                style={styles.cross}
                onPress={() => removePhoto(index)}
              >
                <MaterialCommunityIcons
                  name="close-circle"
                  size={scale(22)}
                  color={theme.colors.primary}
                />
              </TouchableOpacity>
            </View>
          ))}
        </View>
      )}
    </View>
  );
};

export default ImageUploader;

// Your existing styles...

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: scale(24),
    backgroundColor: "#F7F8FA",
    borderRadius: scale(8),
    marginVertical: scale(8),
    elevation: 2,
  },
  iconButton: {
    alignItems: "center",
    justifyContent: "center",
    marginBottom: scale(8),
  },
  text: {
    fontSize: scale(16),
    fontWeight: "500",
    color: theme.colors.secondaryTextColor,
    marginVertical: scale(8),
    textAlign: "center",
  },
  button: {
    marginTop: scale(10),
    borderRadius: scale(6),
    width: "50%",
    borderColor: theme.colors.secondaryTextColor,
    borderWidth: 1,
    overflow: "hidden",
  },
  buttonContent: {
    paddingVertical: scale(6),
    alignItems: "center",
    justifyContent: "center",
  },
  photoRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "flex-start",
    width: "100%",
    marginTop: scale(16),
    paddingHorizontal: scale(16),
  },
  photoWrapper: {
    position: "relative",
    marginRight: IMAGE_MARGIN,
    marginBottom: IMAGE_MARGIN,
    width: IMAGE_SIZE,
    height: IMAGE_SIZE,
  },
  photo: {
    width: "100%",
    height: "100%",
    borderRadius: scale(12),
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  cross: {
    position: "absolute",
    top: scale(-10),
    right: scale(-10),
    zIndex: 2,
    backgroundColor: "white",
    borderRadius: scale(14),
    width: scale(28),
    height: scale(28),
    alignItems: "center",
    justifyContent: "center",
  },
});
