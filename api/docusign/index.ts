import { getToken, handleAuthenticationFailure } from "@/utils/token";
import axios, { isAxiosError } from "axios";
import { BACKEND_URL } from "..";
import {
  DownloadSignedLeaseResponse,
  EmbeddedSigningRequest,
  EmbeddedSigningResponse,
  LeaseSigningStatusResponse,
  LeaseUploadResponse,
  SendLeaseForSigningRequest,
  SendLeaseForSigningResponse,
  VoidEnvelopeRequest,
  VoidEnvelopeResponse,
} from "./types";

// ==================== Manager API Functions ====================

export const uploadLeaseDocument = async (
  connectionId: string,
  file: FormData
): Promise<LeaseUploadResponse> => {
  try {
    const token = await getToken();
    if (!token) {
      throw new Error("Authentication required");
    }

    const res = await axios.post(
      `${BACKEND_URL}/docusign/leases/${connectionId}/upload`,
      file,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return res.data;
  } catch (err) {
    if (isAxiosError(err) && err.response?.status === 401) {
      await handleAuthenticationFailure();
    }
    if (isAxiosError(err) && err.response?.data) {
      throw new Error(
        err.response.data.message || "Failed to upload lease document"
      );
    }
    throw new Error("Failed to upload lease document");
  }
};

export const sendLeaseForSigning = async (
  connectionId: string,
  request?: SendLeaseForSigningRequest
): Promise<SendLeaseForSigningResponse> => {
  try {
    const token = await getToken();
    if (!token) {
      throw new Error("Authentication required");
    }

    const res = await axios.post(
      `${BACKEND_URL}/docusign/leases/${connectionId}/send`,
      request || {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return res.data;
  } catch (err) {
    if (isAxiosError(err) && err.response?.status === 401) {
      await handleAuthenticationFailure();
    }
    if (isAxiosError(err) && err.response?.data) {
      throw new Error(
        err.response.data.message || "Failed to send lease for signing"
      );
    }
    throw new Error("Failed to send lease for signing");
  }
};

export const getLeaseSigningStatus = async (
  connectionId: string
): Promise<LeaseSigningStatusResponse> => {
  try {
    const token = await getToken();
    if (!token) {
      throw new Error("Authentication required");
    }

    const res = await axios.get(
      `${BACKEND_URL}/docusign/leases/${connectionId}/status`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return res.data;
  } catch (err) {
    if (isAxiosError(err) && err.response?.status === 401) {
      await handleAuthenticationFailure();
    }
    if (isAxiosError(err) && err.response?.data) {
      throw new Error(
        err.response.data.message || "Failed to get lease signing status"
      );
    }
    throw new Error("Failed to get lease signing status");
  }
};

export const voidLeaseEnvelope = async (
  connectionId: string,
  request: VoidEnvelopeRequest
): Promise<VoidEnvelopeResponse> => {
  try {
    const token = await getToken();
    if (!token) {
      throw new Error("Authentication required");
    }

    const res = await axios.put(
      `${BACKEND_URL}/docusign/leases/${connectionId}/void`,
      request,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return res.data;
  } catch (err) {
    if (isAxiosError(err) && err.response?.status === 401) {
      await handleAuthenticationFailure();
    }
    if (isAxiosError(err) && err.response?.data) {
      throw new Error(
        err.response.data.message || "Failed to void lease envelope"
      );
    }
    throw new Error("Failed to void lease envelope");
  }
};

export const downloadSignedLease = async (
  connectionId: string
): Promise<DownloadSignedLeaseResponse> => {
  try {
    const token = await getToken();
    if (!token) {
      throw new Error("Authentication required");
    }

    const res = await axios.get(
      `${BACKEND_URL}/docusign/leases/${connectionId}/download`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return res.data;
  } catch (err) {
    if (isAxiosError(err) && err.response?.status === 401) {
      await handleAuthenticationFailure();
    }
    if (isAxiosError(err) && err.response?.data) {
      throw new Error(
        err.response.data.message || "Failed to download signed lease"
      );
    }
    throw new Error("Failed to download signed lease");
  }
};

// ==================== Tenant API Functions ====================

export const getTenantLeaseSigningUrl = async (
  request: EmbeddedSigningRequest
): Promise<EmbeddedSigningResponse> => {
  try {
    const token = await getToken();
    if (!token) {
      throw new Error("Authentication required");
    }

    const res = await axios.get(
      `${BACKEND_URL}/docusign/tenant/lease/signing-url`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        data: request,
      }
    );
    return res.data;
  } catch (err) {
    if (isAxiosError(err) && err.response?.status === 401) {
      await handleAuthenticationFailure();
    }
    if (isAxiosError(err) && err.response?.data) {
      throw new Error(
        err.response.data.message || "Failed to get signing URL"
      );
    }
    throw new Error("Failed to get signing URL");
  }
};

export const getTenantLeaseSigningUrlForConnection = async (
  connectionId: string,
  request: EmbeddedSigningRequest
): Promise<EmbeddedSigningResponse> => {
  try {
    const token = await getToken();
    if (!token) {
      throw new Error("Authentication required");
    }

    const res = await axios.post(
      `${BACKEND_URL}/docusign/tenant/lease/${connectionId}/signing-url`,
      request,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return res.data;
  } catch (err) {
    if (isAxiosError(err) && err.response?.status === 401) {
      await handleAuthenticationFailure();
    }
    if (isAxiosError(err) && err.response?.data) {
      throw new Error(
        err.response.data.message || "Failed to get signing URL"
      );
    }
    throw new Error("Failed to get signing URL");
  }
};

export const getTenantLeaseStatus =
  async (): Promise<LeaseSigningStatusResponse> => {
    try {
      const token = await getToken();
      if (!token) {
        throw new Error("Authentication required");
      }

      const res = await axios.get(
        `${BACKEND_URL}/docusign/tenant/lease/status`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return res.data;
    } catch (err) {
      if (isAxiosError(err) && err.response?.status === 401) {
        await handleAuthenticationFailure();
      }
      if (isAxiosError(err) && err.response?.data) {
        throw new Error(
          err.response.data.message || "Failed to get lease status"
        );
      }
      throw new Error("Failed to get lease status");
    }
  };

// ==================== Sync Status API ====================

/**
 * Force sync the lease signing status from DocuSign.
 * Call this after tenant completes signing to update status immediately
 * (useful when webhook is not configured).
 */
export const syncLeaseStatus = async (
  connectionId: string
): Promise<LeaseSigningStatusResponse> => {
  try {
    const token = await getToken();
    if (!token) {
      throw new Error("Authentication required");
    }

    const res = await axios.post(
      `${BACKEND_URL}/docusign/leases/${connectionId}/sync-status`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return res.data;
  } catch (err) {
    if (isAxiosError(err) && err.response?.status === 401) {
      await handleAuthenticationFailure();
    }
    if (isAxiosError(err) && err.response?.data) {
      throw new Error(
        err.response.data.message || "Failed to sync lease status"
      );
    }
    throw new Error("Failed to sync lease status");
  }
};
