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
        title: "Nom de l'entreprise",
        content: "Nechi Elevateur",
        isActive: true
      },
      {
        key: "hero.title",
        title: "Titre principal",
        content: "Fabricant d'Ascenseurs\nde Qualité",
        isActive: true
      },
      {
        key: "hero.subtitle",
        title: "Sous-titre",
        content: "Spécialistes en fabrication d'ascenseurs, monte-charges et toits ouvrants depuis plus de 20 ans. Nous offrons des solutions de transport vertical adaptées à vos besoins.",
        isActive: true
      },
      {
        key: "about.title",
        title: "Titre À Propos",
        content: "À Propos de Nechi Elevateur",
        isActive: true
      },
      {
        key: "about.content",
        title: "Contenu À Propos",
        content: "Nechi Elevateur est une entreprise spécialisée dans la fabrication et l'installation d'ascenseurs, monte-charges et toits ouvrants. Fort de notre expérience de plus de 20 ans, nous offrons des solutions de qualité adaptées aux besoins spécifiques de chaque client.",
        isActive: true
      }
    ];

    defaultContentSections.forEach(section => {
      this.contentSections.set(section.key, {
        id: this.contentSections.size + 1,
        key: section.key,
        title: section.title || null,
        content: section.content || null,
        imageUrl: section.imageUrl || null,
        isActive: section.isActive ?? true
      });
    });

    // Initialize default services
    const defaultServices: InsertService[] = [
      {
        title: "Ascenseurs",
        description: "Fabrication et installation d'ascenseurs pour bâtiments résidentiels et commerciaux.",
        icon: "fas fa-building",
        features: ["Installation professionnelle", "Maintenance préventive", "Modernisation"],
        isActive: true
      },
      {
        title: "Monte-charges",
        description: "Solutions de transport vertical pour marchandises et équipements lourds.",
        icon: "fas fa-boxes",
        features: ["Capacité jusqu'à 5 tonnes", "Systèmes hydrauliques", "Sécurité renforcée"],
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
      this.services.set(this.currentServiceId++, {
        id: this.currentServiceId,
        title: service.title,
        description: service.description,
        icon: service.icon,
        features: service.features,
        isActive: service.isActive ?? true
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
      this.projects.set(this.currentProjectId++, {
        id: this.currentProjectId,
        title: project.title,
        description: project.description,
        imageUrl: project.imageUrl || null,
        status: project.status,
        isActive: project.isActive ?? true
      });
    });

    // Initialize default contact info
    this.contactInfo = {
      id: 1,
      address: "AV Habib Bourguiba, Beni Khiar, Tunisia",
      phone: "+216 98 202 411",
      email: "nechielevateur@gmail.com"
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
    const section: ContentSection = { 
      id, 
      key: data.key,
      title: data.title || null,
      content: data.content || null,
      imageUrl: data.imageUrl || null,
      isActive: data.isActive ?? true
    };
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
    const service: Service = { 
      id, 
      title: data.title,
      description: data.description,
      icon: data.icon,
      features: data.features,
      isActive: data.isActive ?? true
    };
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
    const project: Project = { 
      id, 
      title: data.title,
      description: data.description,
      imageUrl: data.imageUrl || null,
      status: data.status,
      isActive: data.isActive ?? true
    };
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
    const message: ContactMessage = { 
      id, 
      name: data.name,
      email: data.email,
      phone: data.phone || null,
      projectType: data.projectType || null,
      message: data.message
    };
    this.contactMessages.set(id, message);
    return message;
  }
}

export const storage = new MemStorage();
