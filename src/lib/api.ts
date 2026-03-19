const BASE_URL = "http://localhost:5054";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface SubmitOrderPayload {
  buyerName: string;
  phoneNumber: string;
  country: string;          // Full Arabic country name as string
  employeesCount: number;
  paymentMethod: string;
  paymentProof?: string;    // URL returned from upload endpoint
  notes?: string;
}

export interface UploadProofResponse {
  url: string;
  fileName: string;
}

export interface CheckPhoneResponse {
  exists: boolean;
}

// ─── Check if phone number exists ─────────────────────────────────────────────

export async function checkPhoneExists(phone: string): Promise<boolean> {
  try {
    const res = await fetch(`${BASE_URL}/api/orders/check-phone?phone=${encodeURIComponent(phone)}`);
    if (!res.ok) return false;
    const data = await res.json() as CheckPhoneResponse;
    return data.exists;
  } catch {
    return false;
  }
}

export interface ApiCard {
  id: string;
  senderName: string;
  employeeName: string;
  companyName: string;
  message: string;
  template: number;
  music?: string;
  slug: string;
  createdAt: string;
}

// ─── Upload payment proof screenshot ─────────────────────────────────────────

export async function uploadPaymentProof(file: File): Promise<UploadProofResponse> {
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch(`${BASE_URL}/api/uploads/payment-proof`, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`فشل رفع الإيصال: ${errText}`);
  }

  return res.json() as Promise<UploadProofResponse>;
}

// ─── Submit order ─────────────────────────────────────────────────────────────

export async function submitOrder(payload: SubmitOrderPayload): Promise<void> {
  const res = await fetch(`${BASE_URL}/api/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`فشل إرسال الطلب: ${errText}`);
  }
}

// ─── Get card by slug ─────────────────────────────────────────────────────────

export async function getCardBySlugFromApi(slug: string): Promise<ApiCard | null> {
  try {
    const res = await fetch(`${BASE_URL}/api/cards/${slug}`);
    if (!res.ok) return null;
    return res.json() as Promise<ApiCard>;
  } catch {
    return null;
  }
}
