import { uploadImage } from "@/api/images/image";
import { ImageS3 } from "@/api/images/types";
import { theme } from "@/styles/theme";
import { FileType } from "@/types/shared/image";
import { getFormData } from "@/utils/image";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { useEffect, useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { ActivityIndicator, Button } from "react-native-paper";
import { scale } from "react-native-size-matters";
import ImagePreview from "./ImagePreview";
import ToastHelper from "./Toast";

const IMAGE_SIZE = scale(100);
const IMAGE_MARGIN = scale(8);

interface ImageUploaderProps {
  photoUrls: string[];
  setPhotoUrls: React.Dispatch<React.SetStateAction<string[]>>;
  fileType: FileType;
}

const ImageUploader = ({
  photoUrls,
  setPhotoUrls,
  fileType,
}: ImageUploaderProps) => {
  const [selectedPhotos, setSelectedPhotos] = useState<string[]>(photoUrls);
  const [isLoading, setIsLoading] = useState(false);
  const [images, setImages] = useState<ImageS3[]>([]);
  const [removingIndexes, setRemovingIndexes] = useState<number[]>([]);
  const [previewVisible, setPreviewVisible] = useState(false);
  const [currentPreviewUri, setCurrentPreviewUri] = useState<string | null>(
    null
  );

  useEffect(() => {
    setSelectedPhotos(photoUrls);
  }, [photoUrls]);

  const handleAddPhotos = async () => {
    setIsLoading(true);
    let pickedImage: ImagePicker.ImagePickerAsset | null = null;

    try {
      pickedImage = await pickImage();
      if (!pickedImage) {
        throw new Error("Failed to pick image");
      }

      setSelectedPhotos([...selectedPhotos, pickedImage.uri]);
      const formData = getFormData(pickedImage, fileType);
      const response = await uploadImage(formData);
      setPhotoUrls([...photoUrls, response.data.fileUrl]);
      setImages([...images, response.data]);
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

  const removePhoto = async (index: number, localUrl: string) => {
    setRemovingIndexes((prev) => [...prev, index]);

    try {
      const newPhotos = selectedPhotos.filter((_, i) => i !== index);
      setSelectedPhotos(newPhotos);
      setImages((prev) => prev.filter((_, i) => i !== index));

      const newPhotoUrls = photoUrls.filter((_, i) => i !== index);
      setPhotoUrls(newPhotoUrls);

      ToastHelper.success("Image removed!");
    } catch {
      ToastHelper.error({ title: "Failed to remove image. Please try again." });
    } finally {
      setRemovingIndexes((prev) => prev.filter((i) => i !== index));
    }
  };


  const openPreview = (uri: string) => {
    setCurrentPreviewUri(uri);
    setPreviewVisible(true);
  };

  const closePreview = () => {
    setPreviewVisible(false);
    setCurrentPreviewUri(null);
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
      <View style={styles.photoRow}>
        {selectedPhotos.map((url, index) => (
          <TouchableOpacity key={index} onPress={() => openPreview(url)}>
            <View style={styles.photoWrapper}>
              <Image source={{ uri: url }} style={styles.photo} />
              {removingIndexes.includes(index) && (
                <View style={styles.removingOverlay}>
                  <Text style={styles.removingText}>Removing...</Text>
                  <ActivityIndicator
                    size="small"
                    color={theme.colors.primary}
                  />
                </View>
              )}
              <TouchableOpacity
                style={styles.cross}
                onPress={() => removePhoto(index, url)}
                disabled={removingIndexes.includes(index)}
              >
                <MaterialCommunityIcons
                  name="close-circle"
                  size={scale(22)}
                  color={theme.colors.primary}
                />
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      <ImagePreview
        visible={previewVisible}
        imageUri={currentPreviewUri}
        onClose={closePreview}
      />
    </View>
  );
};

export default ImageUploader;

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
  removingOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: scale(12),
    zIndex: 3,
  },
  removingText: {
    color: "white",
    fontWeight: "bold",
    fontSize: scale(14),
  },
});
