import { readImage } from "@/api/images/image";
import { FileType } from "@/types/shared/image";
import * as ImagePicker from "expo-image-picker";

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

export const getFormData = (pickedImage: ImagePicker.ImagePickerAsset, fileType: FileType): FormData => {
    const formData = new FormData();

    const uriParts = pickedImage.uri.split(".");
    const fileExtension = uriParts[uriParts.length - 1] || "jpg";
    const fileName =
        pickedImage.fileName || `image_${Date.now()}.${fileExtension}`;

    const mimeType = getMimeType(pickedImage.uri);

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
    return formData;
}

export const getImageSourceFromS3 = async (
    fileUrl: string,
    mimeType: string = "image/jpeg"
): Promise<{ uri: string }> => {
    const base64Data = await readImage(fileUrl); // now always returns base64
    return { uri: `data:${mimeType};base64,${base64Data}` };
};
