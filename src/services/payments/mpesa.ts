export interface MPesaPaymentRequest {
  orderId: number;
  amount: number;
  currency: string;
}

export interface PaymentInitResponse {
  checkoutUrl: string;
  providerReference: string;
}

export async function initiateMPesaPayment(
  payload: MPesaPaymentRequest
): Promise<PaymentInitResponse> {
  // TODO: integrate real M-Pesa API
  return {
    checkoutUrl: `https://pay.example-mpesa.com/checkout?order=${payload.orderId}`,
    providerReference: `mp_${payload.orderId}_${Date.now()}`,
  };
}


