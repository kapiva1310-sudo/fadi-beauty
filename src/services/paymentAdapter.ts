import { DemoOrder } from '../types';

export interface CheckoutPayload {
  customerName: string;
  customerEmail: string;
  shippingAddress: string;
  shippingCity: string;
  shippingZip: string;
  paymentMethod: 'pix-demo' | 'cartao-demo' | 'boleto-demo';
  giftWrap: boolean;
  items: DemoOrder['items'];
  total: number;
}

/**
 * Interface de gateway preparada para futura integração com Stripe, Mercado Pago ou Pagar.me.
 */
export interface PaymentGatewayAdapter {
  readonly isDemoMode: boolean;
  processOrder(payload: CheckoutPayload): Promise<DemoOrder>;
}

export class DemoPaymentGateway implements PaymentGatewayAdapter {
  readonly isDemoMode = true;

  async processOrder(payload: CheckoutPayload): Promise<DemoOrder> {
    // Simula latência de validação sem enviar dados financeiros reais
    await new Promise((resolve) => setTimeout(resolve, 650));

    return {
      id: `FADI-${Math.floor(100000 + Math.random() * 900000)}`,
      createdAt: new Date().toISOString(),
      customerName: payload.customerName,
      customerEmail: payload.customerEmail,
      shippingCity: payload.shippingCity,
      items: payload.items,
      total: payload.total,
      giftWrap: payload.giftWrap,
      status: 'Pedido Demonstrativo Confirmado',
    };
  }
}

export const paymentAdapter: PaymentGatewayAdapter = new DemoPaymentGateway();
