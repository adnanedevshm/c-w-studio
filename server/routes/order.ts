import { RequestHandler } from "express";
import twilio from "twilio";

interface OrderRequest {
  customer: {
    name: string;
    email: string;
    phone: string;
    address: {
      street: string;
      city: string;
    };
  };
  items: Array<{
    id: string;
    name: string;
    price: number;
    quantity: number;
    size?: string;
  }>;
  total: number;
}

export const handleOrder: RequestHandler = async (req, res) => {
  try {
    const orderData: OrderRequest = req.body;

    // Validate required fields
    if (
      !orderData.customer ||
      !orderData.customer.name ||
      !orderData.customer.email ||
      !orderData.customer.phone ||
      !orderData.items ||
      orderData.items.length === 0 ||
      !orderData.total
    ) {
      return res.status(400).json({ error: "Missing required order fields" });
    }

    // Create order object
    const orderId = `ORD-${Date.now()}`;
    const orderDate = new Date().toISOString();

    const order = {
      id: orderId,
      date: orderDate,
      customer: orderData.customer,
      items: orderData.items,
      total: orderData.total,
      status: "pending",
    };

    // Send WhatsApp message via Twilio
    const itemsList = orderData.items
      .map(
        (item) =>
          `${item.name}${item.size ? ` (Taille: ${item.size})` : ""} x${item.quantity}`,
      )
      .join("\n");

    const messageBody = `✅ Commande ${orderId} confirmée!\n\n📦 Articles:\n${itemsList}\n\n💰 Total: ${orderData.total.toFixed(2)} MAD\n\n📍 Livraison: ${orderData.customer.address.street}, ${orderData.customer.address.city}\n\nMerci pour votre achat! 🎉`;

    if (process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN) {
      try {
        const client = twilio(
          process.env.TWILIO_ACCOUNT_SID,
          process.env.TWILIO_AUTH_TOKEN,
        );
        const message = await client.messages.create({
          body: messageBody,
          from: process.env.TWILIO_WHATSAPP_NUMBER || "whatsapp:+14155238886",
          to: `whatsapp:${orderData.customer.phone}`,
        });
        console.log(
          `[TWILIO] WhatsApp message sent successfully. SID: ${message.sid}`,
        );
      } catch (twilioError) {
        console.error("[TWILIO] Error sending WhatsApp message:", twilioError);
        // Continue with order processing even if WhatsApp fails
      }
    } else {
      // Demo mode - simulate sending
      console.log(
        `[DEMO] WhatsApp message would be sent to whatsapp:${orderData.customer.phone}`,
      );
      console.log(`[DEMO] Message:\n${messageBody}`);
    }

    // TODO: Save order to database
    // Example structure:
    // const savedOrder = await db.orders.create({
    //   ...order,
    // });

    // Return success response
    res.json({
      success: true,
      order: {
        id: orderId,
        date: orderDate,
        customer: {
          name: orderData.customer.name,
          email: orderData.customer.email,
          phone: orderData.customer.phone,
        },
        total: orderData.total,
        status: "confirmed",
        items: orderData.items,
      },
      message: `Commande ${orderId} confirmée. Confirmation WhatsApp envoyée à ${orderData.customer.phone}`,
    });
  } catch (error) {
    console.error("Order processing error:", error);
    res.status(500).json({
      error: "Failed to process order",
      details: error instanceof Error ? error.message : "Unknown error",
    });
  }
};
