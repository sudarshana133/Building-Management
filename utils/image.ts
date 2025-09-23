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