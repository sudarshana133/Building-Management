import { BaseResponse } from "../types";

export type LeaseSigningStatus =
  | "DRAFT"
  | "SENT"
  | "DELIVERED"
  | "SIGNED"
  | "DECLINED"
  | "EXPIRED"
  | "VOIDED";

export interface LeaseUploadResponse extends BaseResponse {
  data: {
    connectionId: string;
    leaseDocumentUrl: string;
    leaseSigningStatus: LeaseSigningStatus;
  };
}

export interface SendLeaseForSigningRequest {
  emailSubject?: string;
  emailBody?: string;
  expirationDays?: number;
}

export interface SendLeaseForSigningResponse extends BaseResponse {
  data: string; // envelope ID
}

export interface LeaseSigningStatusData {
  connectionId: string;
  leaseDocumentUrl: string | null;
  docusignEnvelopeId: string | null;
  leaseSigningStatus: LeaseSigningStatus | null;
  docusignSentAt: string | null;
  docusignSignedAt: string | null;
  signedDocumentUrl: string | null;
  tenantName: string;
  tenantEmail: string;
  propertyName: string;
}

export interface LeaseSigningStatusResponse extends BaseResponse {
  data: LeaseSigningStatusData;
}

export interface VoidEnvelopeRequest {
  voidReason: string;
}

export interface VoidEnvelopeResponse extends BaseResponse {
  data: null;
}

export interface DownloadSignedLeaseResponse extends BaseResponse {
  data: string; // signed document URL
}

export interface EmbeddedSigningRequest {
  returnUrl: string;
}

export interface EmbeddedSigningData {
  signingUrl: string;
  envelopeId: string;
  expiresAt: number;
}

export interface EmbeddedSigningResponse extends BaseResponse {
  data: EmbeddedSigningData;
}

export type DocuSignSigningEvent =
  | "signing_complete"
  | "decline"
  | "cancel"
  | "exception"
  | "fax_pending"
  | "session_timeout"
  | "ttl_expired"
  | "viewing_complete";

export interface DocuSignReturnParams {
  event: DocuSignSigningEvent;
  envelopeId?: string;
}

export function getLeaseSigningStatusDisplayName(
  status: LeaseSigningStatus | null | undefined
): string {
  if (!status) return "Not Started";

  switch (status) {
    case "DRAFT":
      return "Draft";
    case "SENT":
      return "Sent for Signing";
    case "DELIVERED":
      return "Opened by Tenant";
    case "SIGNED":
      return "Signed";
    case "DECLINED":
      return "Declined";
    case "EXPIRED":
      return "Expired";
    case "VOIDED":
      return "Voided";
    default:
      return status;
  }
}

export function getLeaseSigningStatusColor(
  status: LeaseSigningStatus | null | undefined
): string {
  if (!status) return "#9CA3AF"; // gray-400

  switch (status) {
    case "DRAFT":
      return "#6B7280"; // gray-500
    case "SENT":
      return "#3B82F6"; // blue-500
    case "DELIVERED":
      return "#F59E0B"; // amber-500
    case "SIGNED":
      return "#10B981"; // emerald-500
    case "DECLINED":
      return "#EF4444"; // red-500
    case "EXPIRED":
      return "#F97316"; // orange-500
    case "VOIDED":
      return "#6B7280"; // gray-500
    default:
      return "#9CA3AF";
  }
}

export function canResendLease(
  status: LeaseSigningStatus | null | undefined
): boolean {
  return (
    status === "DECLINED" ||
    status === "EXPIRED" ||
    status === "VOIDED" ||
    status === "DRAFT"
  );
}

export function canVoidLease(
  status: LeaseSigningStatus | null | undefined
): boolean {
  return status === "SENT" || status === "DELIVERED";
}

export function canDownloadSignedLease(
  status: LeaseSigningStatus | null | undefined
): boolean {
  return status === "SIGNED";
}

export function canSignLease(
  status: LeaseSigningStatus | null | undefined
): boolean {
  return status === "SENT" || status === "DELIVERED";
}
