import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api, errorSchemas } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.post(api.contact.submit.path, async (req, res) => {
    try {
      const input = api.contact.submit.input.parse(req.body);
      const message = await storage.createMessage(input);
      
      // Simulate email sending
      console.log(`[Email Mock] Sending email to owner from: ${input.email}`);
      console.log(`[Email Mock] Subject: New Contact Form Submission from ${input.name}`);
      console.log(`[Email Mock] Body: ${input.message}`);

      res.json(message);
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({
          message: "Validation failed",
          field: err.errors[0].message
        });
      } else {
        console.error(err);
        res.status(500).json({ message: "Internal server error" });
      }
    }
  });

  return httpServer;
}
