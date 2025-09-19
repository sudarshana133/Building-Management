export type OTPState = 'idle' | 'sending' | 'sent' | 'entering' | 'verifying' | 'verified' | 'failed' | 'resending';

export interface OTPData {
  code: string;
  state: OTPState;
  error: string;
  resendTimer: number;
  attempts: number;
}

export interface OTPValidationResult {
  success: boolean;
  message: string;
  data?: any;
}
