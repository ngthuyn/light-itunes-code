export interface Claim {
  id: number;
  fandom: string;
  email: string;
  code: string;
  time: string;
}

export interface Stats {
  total: number;
  claimed: number;
  remaining: number;
  pending?: number;
}
export interface ClaimResponse {
  success: boolean;
  code?: string;
  message?: string;
}
export interface ClaimResponse {
  success: boolean;
  code?: string;
  token?: string;
  expiresAt?: string;
  message?: string;
}
