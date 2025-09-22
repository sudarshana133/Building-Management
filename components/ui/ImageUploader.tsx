import { theme } from "@/styles/theme";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Button } from "react-native-paper";
import { scale } from "react-native-size-matters";

const IMAGE_SIZE = scale(100);
const IMAGE_MARGIN = scale(8);

interface ImageUploaderProps {
  imageURLs: string[];
  setPhotoUrls: (urls: string[]) => void;
}

const ImageUploader = ({ imageURLs, setPhotoUrls }: ImageUploaderProps) => {
  const handleAddPhotos = () => {
    pickImage();
  };

  const pickImage = async () => {
    try {
      let result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsEditing: false,
        aspect: [4, 3],
        quality: 1,
      });
      if (!result.canceled) {
        setPhotoUrls([...imageURLs, result.assets[0].uri]);
      }
    } catch (error) {
      console.log(JSON.stringify(error));
    }
  };

  const removePhoto = (index: number) => {
    const newUrls = imageURLs.filter((_, i) => i !== index);
    setPhotoUrls(newUrls);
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
      >
        Add Photos
      </Button>
      {imageURLs.length > 0 && (
        <View style={styles.photoRow}>
          {imageURLs.map((url, index) => (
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
