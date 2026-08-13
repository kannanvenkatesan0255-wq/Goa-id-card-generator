import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";

interface BuilderCard {
  id: string;
  name: string;
  photo: string; // Base64 or URL
  role: string;
  eventDate: string;
  photoZoom?: number;
  photoOffsetX?: number;
  photoOffsetY?: number;
  photoRotate?: number;
  createdAt: number;
}

const cardsStore = new Map<string, BuilderCard>();

// Pre-seed a default showcase card
const demoCardId = "hhgoa-demo-2026";
cardsStore.set(demoCardId, {
  id: demoCardId,
  name: "Alex Riviera",
  photo: "", // empty means uses standard placeholder
  role: "Full Stack Developer",
  eventDate: "2026-10-28",
  createdAt: Date.now(),
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "25mb" }));

  // API Endpoints
  app.post("/api/cards", (req, res) => {
    try {
      const {
        name,
        photo,
        role,
        eventDate,
        photoZoom,
        photoOffsetX,
        photoOffsetY,
        photoRotate,
      } = req.body;
      if (!name || typeof name !== "string") {
        return res.status(400).json({ error: "Name is required" });
      }

      // Generate clean unique ID
      const randomSuffix = Math.random().toString(36).substring(2, 8);
      const id = `hh26-${randomSuffix}`;

      const newCard: BuilderCard = {
        id,
        name: name.trim(),
        photo: photo || "",
        role: (role || "BUILDER CLASS").trim(),
        eventDate: (eventDate || "2026-10-28").trim(),
        photoZoom: typeof photoZoom === "number" ? photoZoom : 1,
        photoOffsetX: typeof photoOffsetX === "number" ? photoOffsetX : 0,
        photoOffsetY: typeof photoOffsetY === "number" ? photoOffsetY : 0,
        photoRotate: typeof photoRotate === "number" ? photoRotate : 0,
        createdAt: Date.now(),
      };

      cardsStore.set(id, newCard);

      return res.json({
        success: true,
        card: newCard,
        sharePath: `/share/${id}`,
      });
    } catch (err: any) {
      console.error("Error creating card:", err);
      return res.status(500).json({ error: "Failed to save card" });
    }
  });

  app.get("/api/cards/:id", (req, res) => {
    const { id } = req.params;
    const card = cardsStore.get(id);

    if (!card) {
      return res.status(404).json({ error: "Builder ID card not found" });
    }

    return res.json({ success: true, card });
  });

  // Handle Share Pages with Dynamic Meta Tags for Social Media & Preview
  app.get("/share/:id", async (req, res, next) => {
    const { id } = req.params;
    const card = cardsStore.get(id);

    const userName = card ? card.name : "Builder";
    const title = `${userName}'s Builder ID — Hacker House Goa 2026`;
    const description = `${userName} is building at Hacker House Goa 2026! Check out their official Builder ID Card.`;

    try {
      let html = "";
      if (process.env.NODE_ENV !== "production") {
        html = fs.readFileSync(path.join(process.cwd(), "index.html"), "utf-8");
      } else {
        html = fs.readFileSync(path.join(process.cwd(), "dist", "index.html"), "utf-8");
      }

      // Replace default meta tags dynamically
      html = html.replace(/<title>.*?<\/title>/, `<title>${title}</title>`);
      html = html.replace(
        /<meta property="og:title" content=".*?" \/>/,
        `<meta property="og:title" content="${title}" />`
      );
      html = html.replace(
        /<meta property="og:description" content=".*?" \/>/,
        `<meta property="og:description" content="${description}" />`
      );
      html = html.replace(
        /<meta name="description" content=".*?" \/>/,
        `<meta name="description" content="${description}" />`
      );

      return res.status(200).set({ "Content-Type": "text/html" }).send(html);
    } catch (err) {
      next(err);
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
