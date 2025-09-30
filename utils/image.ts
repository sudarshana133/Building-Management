import { readImage } from "@/api/images/image";
import { FileType } from "@/types/shared/image";
import * as ImagePicker from "expo-image-picker";
import { Platform } from "react-native";

export const getMimeType = (uri: string): string => {
    const extension = uri.split(".").pop()?.toLowerCase() || "jpg";
    switch (extension) {
        case "jpg":
        case "jpeg":
            return "image/jpeg";
        case "png":
            return "image/png";
        case "gif":
            return "image/gif";
        case "webp":
            return "image/webp";
        default:
            return "image/jpeg";
    }
};

export const getFormData = (
    pickedImage: ImagePicker.ImagePickerAsset,
    fileType: FileType
): FormData => {
    const formData = new FormData();

    const uriParts = pickedImage.uri.split("/");
    const fileName = pickedImage.fileName || uriParts[uriParts.length - 1] || `image_${Date.now()}.jpg`;
    const mimeType = getMimeType(fileName);

    const cleanedUri =
        Platform.OS === "ios"
            ? pickedImage.uri.replace("file://", "")
            : pickedImage.uri;

    formData.append("file", {
        uri: cleanedUri,
        type: mimeType,
        name: fileName,
    } as any);

    formData.append(
        "uploadRequest",
        JSON.stringify({
            fileType: fileType,
            description:
                fileType === "MAINTENANCE" ? "Maintenance Image" : "Image",
        })
    );
    return formData;
};

export const getImageSourceFromS3 = async (
    fileUrl: string,
    mimeType: string = "image/jpeg"
): Promise<{ uri: string }> => {
    const base64Data = await readImage(fileUrl); // now always returns base64
    return { uri: `data:${mimeType};base64,${base64Data}` };
};
