import { db } from "./db-sqlite";
import { users, contentSections, services, projects, contactInfo } from "@shared/schema-sqlite";

export async function seedDatabase() {
  try {
    // Check if data already exists
    const existingContent = await db.select().from(contentSections).limit(1);
    if (existingContent.length > 0) {
      console.log("Database already seeded, skipping...");
      return;
    }

    // Insert default content sections
    await db.insert(contentSections).values([
      { key: "company.name", title: "Nom de l'entreprise", content: "Nechi Elevateur", imageUrl: null, isActive: true },
      { key: "hero.title", title: "Titre principal", content: "Fabricant d'Ascenseurs\nde Qualité", imageUrl: null, isActive: true },
      { key: "hero.subtitle", title: "Sous-titre", content: "Spécialistes en fabrication d'ascenseurs, monte-charges et toits ouvrants depuis plus de 20 ans. Nous offrons des solutions de transport vertical adaptées à vos besoins.", imageUrl: null, isActive: true },
      { key: "about.title", title: "Titre À Propos", content: "À Propos de Nechi Elevateur", imageUrl: null, isActive: true },
      { key: "about.content", title: "Contenu À Propos", content: "Nechi Elevateur est une entreprise spécialisée dans la fabrication et l'installation d'ascenseurs, monte-charges et toits ouvrants. Fort de notre expérience de plus de 20 ans, nous offrons des solutions de qualité adaptées aux besoins spécifiques de chaque client.", imageUrl: null, isActive: true }
    ]);

    // Insert default services
    await db.insert(services).values([
      {
        title: "Ascenseurs",
        description: "Fabrication et installation d'ascenseurs pour bâtiments résidentiels et commerciaux.",
        icon: "fas fa-building",
        features: JSON.stringify(["Installation professionnelle", "Maintenance préventive", "Modernisation"]),
        isActive: true
      },
      {
        title: "Monte-charges",
        description: "Solutions de transport vertical pour marchandises et équipements lourds.",
        icon: "fas fa-boxes",
        features: JSON.stringify(["Capacité jusqu'à 5 tonnes", "Systèmes hydrauliques", "Sécurité renforcée"]),
        isActive: true
      },
      {
        title: "Toits Ouvrants",
        description: "Systèmes de toits ouvrants automatiques et manuels. Solutions innovantes pour améliorer l'éclairage naturel et la ventilation.",
        icon: "fas fa-home",
        features: JSON.stringify(["Motorisation silencieuse", "Étanchéité garantie", "Télécommande incluse"]),
        isActive: true
      }
    ]);

    // Insert default projects
    await db.insert(projects).values([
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
    ]);

    // Insert default contact info
    await db.insert(contactInfo).values({
      address: "123 Rue de l'Industrie, 75000 Paris, France",
      phone: "+33 1 23 45 67 89",
      email: "contact@nechi-elevateur.fr"
    });

    console.log("Database seeded successfully!");
  } catch (error) {
    console.error("Error seeding database:", error);
  }
}
