/**
 * Shared code between client and server
 * Useful to share types between client and server
 * and/or small pure JS functions that can be used on both client and server
 */

/**
 * Example response type for /api/demo
 */
export interface DemoResponse {
  message: string;
}

/**
 * Order response type for /api/order (Twilio WhatsApp-integrated checkout)
 */
export interface OrderResponse {
  success: boolean;
  order: {
    id: string;
    date: string;
    customer: {
      name: string;
      email: string;
      phone: string;
    };
    total: number;
    status: string;
    items: Array<{
      id: string;
      name: string;
      price: number;
      quantity: number;
    }>;
  };
  message: string;
}
