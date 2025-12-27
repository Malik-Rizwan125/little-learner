import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { insertInquirySchema } from "@shared/schema";
import { storeInquiryInFirebase } from "./firebase";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.post(api.inquiries.create.path, async (req, res) => {
    try {
      const input = api.inquiries.create.input.parse(req.body);
      const inquiry = await storage.createInquiry(input);

      // Store in Firebase asynchronously
      storeInquiryInFirebase(input).catch(err =>
        console.error("Async Firebase storage failed:", err)
      );

      res.status(201).json(inquiry);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.get(api.announcements.list.path, async (req, res) => {
    const announcements = await storage.getAnnouncements();
    res.json(announcements);
  });

  // Seed data function
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existingAnnouncements = await storage.getAnnouncements();
  if (existingAnnouncements.length === 0) {
    await storage.createAnnouncement({
      title: "Annual Science Fair",
      content: "Join us on Friday, March 15th for our Annual Science Fair! Students from all grades will be showcasing their innovative projects in the gymnasium. Parents and community members are welcome to attend from 5:00 PM to 7:00 PM.",
      date: new Date("2024-03-15T17:00:00"),
      category: "Event"
    });
    await storage.createAnnouncement({
      title: "New Library Books Arrived",
      content: "We are excited to announce the arrival of over 200 new books for our library! From picture books for our youngest readers to chapter books for our 5th graders, there is something for everyone to enjoy.",
      date: new Date("2024-02-20T09:00:00"),
      category: "News"
    });
    await storage.createAnnouncement({
      title: "Spring Break Dates",
      content: "A friendly reminder that Spring Break will be from April 1st to April 5th. School will resume on Monday, April 8th. Have a safe and restful break!",
      date: new Date("2024-04-01T00:00:00"),
      category: "Reminder"
    });
  }
}
