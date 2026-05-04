import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage-dev";
import { 
  insertContentSectionSchema, 
  insertServiceSchema, 
  insertProjectSchema, 
  insertContactInfoSchema, 
  insertContactMessageSchema 
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Content sections routes
  app.get("/api/content-sections", async (req, res) => {
    try {
      const sections = await storage.getAllContentSections();
      res.json(sections);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch content sections" });
    }
  });

  app.get("/api/content-sections/:key", async (req, res) => {
    try {
      const section = await storage.getContentSectionByKey(req.params.key);
      if (!section) {
        return res.status(404).json({ message: "Content section not found" });
      }
      res.json(section);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch content section" });
    }
  });

  app.put("/api/content-sections/:key", async (req, res) => {
    try {
      const updated = await storage.updateContentSection(req.params.key, req.body);
      if (!updated) {
        return res.status(404).json({ message: "Content section not found" });
      }
      res.json(updated);
    } catch (error) {
      res.status(500).json({ message: "Failed to update content section" });
    }
  });

  app.post("/api/content-sections", async (req, res) => {
    try {
      const validatedData = insertContentSectionSchema.parse(req.body);
      const section = await storage.createContentSection(validatedData);
      res.status(201).json(section);
    } catch (error) {
      res.status(400).json({ message: "Invalid content section data" });
    }
  });

  // Services routes
  app.get("/api/services", async (req, res) => {
    try {
      const services = await storage.getAllServices();
      res.json(services);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch services" });
    }
  });

  app.get("/api/services/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const service = await storage.getService(id);
      if (!service) {
        return res.status(404).json({ message: "Service not found" });
      }
      res.json(service);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch service" });
    }
  });

  app.put("/api/services/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const updated = await storage.updateService(id, req.body);
      if (!updated) {
        return res.status(404).json({ message: "Service not found" });
      }
      res.json(updated);
    } catch (error) {
      res.status(500).json({ message: "Failed to update service" });
    }
  });

  app.post("/api/services", async (req, res) => {
    try {
      const validatedData = insertServiceSchema.parse(req.body);
      const service = await storage.createService(validatedData);
      res.status(201).json(service);
    } catch (error) {
      res.status(400).json({ message: "Invalid service data" });
    }
  });

  // Projects routes
  app.get("/api/projects", async (req, res) => {
    try {
      const projects = await storage.getAllProjects();
      res.json(projects);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch projects" });
    }
  });

  app.get("/api/projects/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const project = await storage.getProject(id);
      if (!project) {
        return res.status(404).json({ message: "Project not found" });
      }
      res.json(project);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch project" });
    }
  });

  app.put("/api/projects/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const updated = await storage.updateProject(id, req.body);
      if (!updated) {
        return res.status(404).json({ message: "Project not found" });
      }
      res.json(updated);
    } catch (error) {
      res.status(500).json({ message: "Failed to update project" });
    }
  });

  app.post("/api/projects", async (req, res) => {
    try {
      const validatedData = insertProjectSchema.parse(req.body);
      const project = await storage.createProject(validatedData);
      res.status(201).json(project);
    } catch (error) {
      res.status(400).json({ message: "Invalid project data" });
    }
  });

  // Contact info routes
  app.get("/api/contact-info", async (req, res) => {
    try {
      const contactInfo = await storage.getContactInfo();
      if (!contactInfo) {
        return res.status(404).json({ message: "Contact info not found" });
      }
      res.json(contactInfo);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch contact info" });
    }
  });

  app.put("/api/contact-info", async (req, res) => {
    try {
      const updated = await storage.updateContactInfo(req.body);
      if (!updated) {
        return res.status(404).json({ message: "Contact info not found" });
      }
      res.json(updated);
    } catch (error) {
      res.status(500).json({ message: "Failed to update contact info" });
    }
  });

  app.post("/api/contact-info", async (req, res) => {
    try {
      const validatedData = insertContactInfoSchema.parse(req.body);
      const contactInfo = await storage.createContactInfo(validatedData);
      res.status(201).json(contactInfo);
    } catch (error) {
      res.status(400).json({ message: "Invalid contact info data" });
    }
  });

  // Contact messages routes
  app.get("/api/contact-messages", async (req, res) => {
    try {
      const messages = await storage.getAllContactMessages();
      res.json(messages);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch contact messages" });
    }
  });

  app.post("/api/contact-messages", async (req, res) => {
    try {
      const validatedData = insertContactMessageSchema.parse(req.body);
      const message = await storage.createContactMessage(validatedData);
      res.status(201).json(message);
    } catch (error) {
      res.status(400).json({ message: "Invalid contact message data" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
