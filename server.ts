import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import Stripe from "stripe";

let stripeClient: Stripe | null = null;

function getStripe(): Stripe | null {
  if (!stripeClient && process.env.STRIPE_SECRET_KEY) {
    stripeClient = new Stripe(process.env.STRIPE_SECRET_KEY);
  }
  return stripeClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // Stripe Checkout Endpoint
  app.post("/api/payment/create-checkout-session", async (req, res) => {
    try {
      const { amount, serviceTitle, clientName, clientPhone } = req.body;
      const stripe = getStripe();

      if (!stripe) {
        return res.json({
          demo: true,
          message: "STRIPE_SECRET_KEY nije definisan u okruženju. Koristi se interaktivna simulacija kartičnog plaćanja."
        });
      }

      const appUrl = process.env.APP_URL || `http://localhost:${PORT}`;

      const session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        line_items: [
          {
            price_data: {
              currency: "eur",
              product_data: {
                name: `Izrada sajta: ${serviceTitle || "Avansna uplata / Sajt"}`,
                description: `Naručilac: ${clientName || "Klijent"} (${clientPhone || "Nije uneto"})`,
              },
              unit_amount: Math.round((amount || 50) * 100),
            },
            quantity: 1,
          },
        ],
        mode: "payment",
        success_url: `${appUrl}/?payment=success`,
        cancel_url: `${appUrl}/?payment=cancel`,
      });

      res.json({ url: session.url, sessionId: session.id, demo: false });
    } catch (err: any) {
      console.error("Stripe error:", err);
      res.status(500).json({ error: err.message || "Greška pri kreiranju Stripe sesije" });
    }
  });

  // Vite middleware in development mode
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server pokrenut na http://0.0.0.0:${PORT}`);
  });
}

startServer();
