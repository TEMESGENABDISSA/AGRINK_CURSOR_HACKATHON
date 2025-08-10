export interface TelebirrPaymentRequest {
  orderId: number;
  amount: number;
  currency: string;
}

export interface PaymentInitResponse {
  checkoutUrl: string;
  providerReference: string;
}

export async function initiateTelebirrPayment(
  payload: TelebirrPaymentRequest
): Promise<PaymentInitResponse> {
  // TODO: integrate real Telebirr API
  return {
    checkoutUrl: `https://pay.example-telebirr.com/checkout?order=${payload.orderId}`,
    providerReference: `tb_${payload.orderId}_${Date.now()}`,
  };
}


