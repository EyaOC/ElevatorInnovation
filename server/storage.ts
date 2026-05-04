import { 
  users, 
  contentSections, 
  services, 
  projects, 
  contactInfo, 
  contactMessages,
  type User, 
  type InsertUser,
  type ContentSection,
  type InsertContentSection,
  type Service,
  type InsertService,
  type Project,
  type InsertProject,
  type ContactInfo,
  type InsertContactInfo,
  type ContactMessage,
  type InsertContactMessage
} from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  // Users
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Content Sections
  getAllContentSections(): Promise<ContentSection[]>;
  getContentSectionByKey(key: string): Promise<ContentSection | undefined>;
  updateContentSection(key: string, data: Partial<ContentSection>): Promise<ContentSection | undefined>;
  createContentSection(data: InsertContentSection): Promise<ContentSection>;
  
  // Services
  getAllServices(): Promise<Service[]>;
  getService(id: number): Promise<Service | undefined>;
  updateService(id: number, data: Partial<Service>): Promise<Service | undefined>;
  createService(data: InsertService): Promise<Service>;
  
  // Projects
  getAllProjects(): Promise<Project[]>;
  getProject(id: number): Promise<Project | undefined>;
  updateProject(id: number, data: Partial<Project>): Promise<Project | undefined>;
  createProject(data: InsertProject): Promise<Project>;
  
  // Contact Info
  getContactInfo(): Promise<ContactInfo | undefined>;
  updateContactInfo(data: Partial<ContactInfo>): Promise<ContactInfo | undefined>;
  createContactInfo(data: InsertContactInfo): Promise<ContactInfo>;
  
  // Contact Messages
  getAllContactMessages(): Promise<ContactMessage[]>;
  createContactMessage(data: InsertContactMessage): Promise<ContactMessage>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private contentSections: Map<string, ContentSection>;
  private services: Map<number, Service>;
  private projects: Map<number, Project>;
  private contactInfo: ContactInfo | undefined;
  private contactMessages: Map<number, ContactMessage>;
  
  private currentUserId: number;
  private currentServiceId: number;
  private currentProjectId: number;
  private currentContactMessageId: number;

  constructor() {
    this.users = new Map();
    this.contentSections = new Map();
    this.services = new Map();
    this.projects = new Map();
    this.contactMessages = new Map();
    this.currentUserId = 1;
    this.currentServiceId = 1;
    this.currentProjectId = 1;
    this.currentContactMessageId = 1;
    
    this.initializeDefaultData();
  }

  private initializeDefaultData() {
    // Initialize default content sections
    const defaultContentSections: InsertContentSection[] = [
      {
        key: "company.name",
        title: "Company Name",
        content: "Nechi Elevateur",
        isActive: true
      },
      {
        key: "hero.title",
        title: "Hero Title",
        content: "Fabricant d'Ascenseurs\nde Qualité",
        isActive: true
      },
      {
        key: "hero.subtitle",
        title: "Hero Subtitle",
        content: "Spécialistes en fabrication d'ascenseurs, monte-charges et toits ouvrants depuis plus de 20 ans. Nous offrons des solutions de transport vertical adaptées à vos besoins.",
        isActive: true
      },
      {
        key: "services.title",
        title: "Services Title",
        content: "Nos Services",
        isActive: true
      },
      {
        key: "services.subtitle",
        title: "Services Subtitle",
        content: "Découvrez notre gamme complète de services pour tous vos besoins en transport vertical",
        isActive: true
      },
      {
        key: "products.title",
        title: "Products Title",
        content: "Nos Réalisations",
        isActive: true
      },
      {
        key: "products.subtitle",
        title: "Products Subtitle",
        content: "Découvrez quelques-uns de nos projets récents et nos installations réussies",
        isActive: true
      },
      {
        key: "about.title",
        title: "About Title",
        content: "À Propos de Nechi Elevateur",
        isActive: true
      },
      {
        key: "about.description",
        title: "About Description",
        content: "Depuis plus de 20 ans, Nechi Elevateur s'impose comme un leader dans la fabrication et l'installation d'ascenseurs, monte-charges et systèmes de toits ouvrants. Notre expertise technique et notre engagement envers la qualité nous permettent de livrer des solutions fiables et durables.",
        isActive: true
      },
      {
        key: "contact.title",
        title: "Contact Title",
        content: "Contactez-Nous",
        isActive: true
      },
      {
        key: "contact.subtitle",
        title: "Contact Subtitle",
        content: "Prêt à démarrer votre projet ? Contactez-nous pour un devis personnalisé",
        isActive: true
      },
      {
        key: "footer.copyright",
        title: "Footer Copyright",
        content: "© 2024 Nechi Elevateur. Tous droits réservés.",
        isActive: true
      }
    ];

    defaultContentSections.forEach(section => {
      this.contentSections.set(section.key, {
        id: this.contentSections.size + 1,
        ...section
      });
    });

    // Initialize default services
    const defaultServices: InsertService[] = [
      {
        title: "Ascenseurs",
        description: "Fabrication et installation d'ascenseurs pour immeubles résidentiels et commerciaux. Solutions modernes et fiables adaptées à vos exigences.",
        icon: "fas fa-building",
        features: ["Installation professionnelle", "Maintenance préventive", "Dépannage 24/7"],
        isActive: true
      },
      {
        title: "Monte-charges",
        description: "Monte-charges industriels et commerciaux pour le transport de marchandises. Robustes et efficaces pour optimiser vos opérations logistiques.",
        icon: "fas fa-boxes",
        features: ["Capacité sur mesure", "Systèmes de sécurité avancés", "Entretien régulier"],
        isActive: true
      },
      {
        title: "Toits Ouvrants",
        description: "Systèmes de toits ouvrants automatiques et manuels. Solutions innovantes pour améliorer l'éclairage naturel et la ventilation.",
        icon: "fas fa-home",
        features: ["Motorisation silencieuse", "Étanchéité garantie", "Télécommande incluse"],
        isActive: true
      }
    ];

    defaultServices.forEach(service => {
      this.services.set(this.currentServiceId, {
        id: this.currentServiceId++,
        ...service
      });
    });

    // Initialize default projects
    const defaultProjects: InsertProject[] = [
      {
        title: "Plateforme Industrielle",
        description: "Installation complète pour immeuble de 8 étages avec finitions haut de gamme.",
        imageUrl: "https://images.unsplash.com/photo-1543373014-cfe4f4bc1cdf?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
        status: "Projet terminé",
        isActive: true
      },
      {
        title: "Monte-charge Industriel",
        description: "Solution sur mesure pour entrepôt avec capacité de charge de 2 tonnes.",
        imageUrl: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
        status: "En cours",
        isActive: true
      },
      {
        title: "Toit Ouvrant Automatique",
        description: "Installation de toit ouvrant motorisé pour restaurant avec système de capteurs.",
        imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
        status: "Projet terminé",
        isActive: true
      }
    ];

    defaultProjects.forEach(project => {
      this.projects.set(this.currentProjectId, {
        id: this.currentProjectId++,
        ...project
      });
    });

    // Initialize default contact info
    this.contactInfo = {
      id: 1,
      address: "123 Rue de l'Industrie, 75000 Paris, France",
      phone: "+33 1 23 45 67 89",
      email: "contact@nechi-elevateur.fr"
    };
  }

  // User methods
  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentUserId++;
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Content sections methods
  async getAllContentSections(): Promise<ContentSection[]> {
    return Array.from(this.contentSections.values());
  }

  async getContentSectionByKey(key: string): Promise<ContentSection | undefined> {
    return this.contentSections.get(key);
  }

  async updateContentSection(key: string, data: Partial<ContentSection>): Promise<ContentSection | undefined> {
    const existing = this.contentSections.get(key);
    if (existing) {
      const updated = { ...existing, ...data };
      this.contentSections.set(key, updated);
      return updated;
    }
    return undefined;
  }

  async createContentSection(data: InsertContentSection): Promise<ContentSection> {
    const id = this.contentSections.size + 1;
    const section: ContentSection = { id, ...data };
    this.contentSections.set(data.key, section);
    return section;
  }

  // Services methods
  async getAllServices(): Promise<Service[]> {
    return Array.from(this.services.values());
  }

  async getService(id: number): Promise<Service | undefined> {
    return this.services.get(id);
  }

  async updateService(id: number, data: Partial<Service>): Promise<Service | undefined> {
    const existing = this.services.get(id);
    if (existing) {
      const updated = { ...existing, ...data };
      this.services.set(id, updated);
      return updated;
    }
    return undefined;
  }

  async createService(data: InsertService): Promise<Service> {
    const id = this.currentServiceId++;
    const service: Service = { id, ...data };
    this.services.set(id, service);
    return service;
  }

  // Projects methods
  async getAllProjects(): Promise<Project[]> {
    return Array.from(this.projects.values());
  }

  async getProject(id: number): Promise<Project | undefined> {
    return this.projects.get(id);
  }

  async updateProject(id: number, data: Partial<Project>): Promise<Project | undefined> {
    const existing = this.projects.get(id);
    if (existing) {
      const updated = { ...existing, ...data };
      this.projects.set(id, updated);
      return updated;
    }
    return undefined;
  }

  async createProject(data: InsertProject): Promise<Project> {
    const id = this.currentProjectId++;
    const project: Project = { id, ...data };
    this.projects.set(id, project);
    return project;
  }

  // Contact info methods
  async getContactInfo(): Promise<ContactInfo | undefined> {
    return this.contactInfo;
  }

  async updateContactInfo(data: Partial<ContactInfo>): Promise<ContactInfo | undefined> {
    if (this.contactInfo) {
      this.contactInfo = { ...this.contactInfo, ...data };
      return this.contactInfo;
    }
    return undefined;
  }

  async createContactInfo(data: InsertContactInfo): Promise<ContactInfo> {
    const id = 1;
    this.contactInfo = { id, ...data };
    return this.contactInfo;
  }

  // Contact messages methods
  async getAllContactMessages(): Promise<ContactMessage[]> {
    return Array.from(this.contactMessages.values());
  }

  async createContactMessage(data: InsertContactMessage): Promise<ContactMessage> {
    const id = this.currentContactMessageId++;
    const message: ContactMessage = { id, ...data };
    this.contactMessages.set(id, message);
    return message;
  }
}

export class DatabaseStorage implements IStorage {
  // Users
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  // Content Sections
  async getAllContentSections(): Promise<ContentSection[]> {
    return await db.select().from(contentSections);
  }

  async getContentSectionByKey(key: string): Promise<ContentSection | undefined> {
    const [section] = await db.select().from(contentSections).where(eq(contentSections.key, key));
    return section || undefined;
  }

  async updateContentSection(key: string, data: Partial<ContentSection>): Promise<ContentSection | undefined> {
    const [section] = await db
      .update(contentSections)
      .set(data)
      .where(eq(contentSections.key, key))
      .returning();
    return section || undefined;
  }

  async createContentSection(data: InsertContentSection): Promise<ContentSection> {
    const [section] = await db
      .insert(contentSections)
      .values(data)
      .returning();
    return section;
  }

  // Services
  async getAllServices(): Promise<Service[]> {
    return await db.select().from(services);
  }

  async getService(id: number): Promise<Service | undefined> {
    const [service] = await db.select().from(services).where(eq(services.id, id));
    return service || undefined;
  }

  async updateService(id: number, data: Partial<Service>): Promise<Service | undefined> {
    const [service] = await db
      .update(services)
      .set(data)
      .where(eq(services.id, id))
      .returning();
    return service || undefined;
  }

  async createService(data: InsertService): Promise<Service> {
    const [service] = await db
      .insert(services)
      .values(data)
      .returning();
    return service;
  }

  // Projects
  async getAllProjects(): Promise<Project[]> {
    return await db.select().from(projects);
  }

  async getProject(id: number): Promise<Project | undefined> {
    const [project] = await db.select().from(projects).where(eq(projects.id, id));
    return project || undefined;
  }

  async updateProject(id: number, data: Partial<Project>): Promise<Project | undefined> {
    const [project] = await db
      .update(projects)
      .set(data)
      .where(eq(projects.id, id))
      .returning();
    return project || undefined;
  }

  async createProject(data: InsertProject): Promise<Project> {
    const [project] = await db
      .insert(projects)
      .values(data)
      .returning();
    return project;
  }

  // Contact Info
  async getContactInfo(): Promise<ContactInfo | undefined> {
    const [info] = await db.select().from(contactInfo);
    return info || undefined;
  }

  async updateContactInfo(data: Partial<ContactInfo>): Promise<ContactInfo | undefined> {
    const [info] = await db
      .update(contactInfo)
      .set(data)
      .returning();
    return info || undefined;
  }

  async createContactInfo(data: InsertContactInfo): Promise<ContactInfo> {
    const [info] = await db
      .insert(contactInfo)
      .values(data)
      .returning();
    return info;
  }

  // Contact Messages
  async getAllContactMessages(): Promise<ContactMessage[]> {
    return await db.select().from(contactMessages);
  }

  async createContactMessage(data: InsertContactMessage): Promise<ContactMessage> {
    const [message] = await db
      .insert(contactMessages)
      .values(data)
      .returning();
    return message;
  }
}

export const storage = new DatabaseStorage();
