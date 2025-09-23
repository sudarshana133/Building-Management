import { BaseResponse } from "../types";

export interface UploadImageResponse extends BaseResponse {
    data: {
        contentType: string;
        fileName: string;
        fileSize: number;
        fileType: string;
        fileUrl: string;
        uploadedAt: string;
    };
}