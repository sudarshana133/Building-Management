import { BaseResponse } from "../types";

export interface ImageS3 {
    contentType: string;
    fileName: string;
    fileSize: number;
    fileType: string;
    fileUrl: string;
    uploadedAt: string;
}
export interface UploadImageResponse extends BaseResponse {
    data: ImageS3;
}