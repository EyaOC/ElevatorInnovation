import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useAdminMode } from "@/hooks/use-admin-mode";
import { EditModal } from "@/components/edit-modal";
import { PhotoModal } from "@/components/photo-modal";
import { Edit, Image, ArrowLeft, MapPin, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Link } from "wouter";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Project, ContactInfo } from "@shared/schema";

export default function Realisations() {
  const { isAdminMode } = useAdminMode();
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [photoModalOpen, setPhotoModalOpen] = useState(false);
  const [editingContent, setEditingContent] = useState<{ key: string; content: string; title: string } | null>(null);
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    message: ""
  });
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: projects } = useQuery<Project[]>({
    queryKey: ['/api/projects'],
  });

  const handleEdit = (key: string, content: string, title: string) => {
    setEditingContent({ key, content, title });
    setEditModalOpen(true);
  };

  const handleCloseEdit = () => {
    setEditModalOpen(false);
    setEditingContent(null);
  };

  const handlePhotoUpload = (imageUrl: string) => {
    console.log('Photo uploaded:', imageUrl);
  };

  const handleInputChange = (field: string, value: string) => {
    setContactForm(prev => ({ ...prev, [field]: value }));
  };

  const submitMessageMutation = useMutation({
    mutationFn: async (data: typeof contactForm) => {
      const response = await apiRequest("POST", "/api/contact-messages", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Message envoyé",
        description: "Votre message a été envoyé avec succès. Nous vous répondrons bientôt.",
      });
      setContactForm({
        name: "",
        email: "",
        phone: "",
        projectType: "",
        message: ""
      });
    },
    onError: () => {
      toast({
        title: "Erreur",
        description: "Impossible d'envoyer le message. Veuillez réessayer.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (contactForm.name && contactForm.email && contactForm.message) {
      submitMessageMutation.mutate(contactForm);
    }
  };

  const scrollToMonteCharge = () => {
    console.log('Tentative de scroll vers monte-charge-industriel');
    const element = document.getElementById('monte-charge-industriel');
    console.log('Element trouvé:', element);
    if (element) {
      console.log('Scroll en cours...');
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      console.log('Element non trouvé');
    }
  };

  return (
    <>
      <div className="min-h-screen bg-white">
        {/* Header avec navigation */}
        <header className="bg-white shadow-sm sticky top-0 z-40">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center space-x-2">
                <img 
                  src="/logo-nechi-elevateur.png" 
                  alt="Nechi Elevateur Logo" 
                  className="w-14 h-14 object-contain"
                />
                <h1 className="text-xl font-bold text-gray-900">Nechi Elevateur</h1>
              </div>
              
              <div className="hidden md:flex space-x-8">
                <a href="/" className="text-gray-700 hover:text-gray-900 transition-colors">Accueil</a>
                <a href="/realisations" className="text-gray-900 font-semibold">Réalisations</a>
                <button 
                  className="text-gray-700 hover:text-gray-900 transition-colors bg-transparent border-none cursor-pointer"
                  onClick={() => {
                    const contactSection = document.getElementById('contact');
                    contactSection?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Contact
                </button>
              </div>

              <Link href="/">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="text-gray-700"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Retour
                </Button>
              </Link>
            </div>
          </div>
        </header>

        {/* Titre de la page */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Nos Réalisations
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Découvrez nos projets d'ascenseurs, monte-charges et toits ouvrants réalisés avec expertise et professionalism
            </p>
          </div>
        </section>

        {/* Liste des réalisations */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="space-y-16">
              {projects?.map((project, index) => (
                <div 
                  key={project.id} 
                  id={project.title.toLowerCase().replace(/\s+/g, '-')}
                  className={`grid md:grid-cols-2 gap-12 items-center ${
                    index % 2 === 1 ? 'md:grid-flow-col-dense' : ''
                  }`}
                >
                  {/* Image à gauche pour les rangées paires, à droite pour les impaires */}
                  <div className={`${index % 2 === 1 ? 'md:col-start-2' : ''} relative`}>
                    <img 
                      src={project.imageUrl || "https://images.unsplash.com/photo-1543373014-cfe4f4bc1cdf?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"} 
                      alt={project.title}
                      className="w-full h-96 object-cover rounded-xl shadow-lg"
                    />
                    {isAdminMode && (
                      <Button
                        onClick={() => setPhotoModalOpen(true)}
                        className="absolute top-4 right-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg px-3 py-2 text-sm"
                      >
                        <Image className="w-4 h-4 mr-1" />
                        Remplacer Photo
                      </Button>
                    )}
                    <div className="absolute bottom-4 left-4 bg-black/70 text-white px-3 py-1 rounded-lg">
                      <span className="text-sm font-medium">{project.status}</span>
                    </div>
                  </div>
                  
                  {/* Texte explicatif à droite pour les rangées paires, à gauche pour les impaires */}
                  <div className={`${index % 2 === 1 ? 'md:col-start-1' : ''} space-y-6`}>
                    <div>
                      <h2 className="text-3xl font-bold text-black mb-4">
                        {project.title}
                      </h2>
                      <div className="w-20 h-1 bg-yellow-500 mb-6"></div>
                    </div>
                    
                    <p className="text-lg text-gray-700 leading-relaxed mb-6">
                      {project.description}
                    </p>
                    
                    <div className="space-y-4">
                      <div className="flex items-center space-x-4">
                        <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                        <span className="text-gray-700 font-medium">Status: {project.status}</span>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                        <span className="text-gray-700 font-medium">Client satisfait</span>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                        <span className="text-gray-700 font-medium">Garantie 5 ans</span>
                      </div>
                    </div>
                    
                    <Button 
                      className="bg-black hover:bg-gray-800 text-white px-8 py-3 rounded-lg font-medium mt-8"
                      onClick={scrollToMonteCharge}
                    >
                      Voir les Détails
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bouton Contact */}
        <section className="py-8 bg-white text-center">
          <div className="container mx-auto px-4">
            <Button 
              className="bg-yellow-500 hover:bg-yellow-600 text-white px-8 py-3 rounded-lg font-medium"
              onClick={() => {
                const contactSection = document.getElementById('contact');
                contactSection?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Contactez-Nous
            </Button>
          </div>
        </section>

        {/* Section Contact */}
        <section id="contact" className="py-20 bg-gray-900 text-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Contactez-Nous
              </h2>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                Prêt à démarrer votre projet ? Contactez-nous pour un devis personnalisé
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-semibold mb-6">Informations de Contact</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gray-700 rounded-lg flex items-center justify-center">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <p className="text-gray-300">
                      AV Habib Bourguiba, Beni Khiar, Tunisia
                    </p>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gray-700 rounded-lg flex items-center justify-center">
                      <Phone className="w-6 h-6" />
                    </div>
                    <p className="text-gray-300">
                      +216 98 202 411
                    </p>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gray-700 rounded-lg flex items-center justify-center">
                      <Mail className="w-6 h-6" />
                    </div>
                    <p className="text-gray-300">
                      nechielevateur@gmail.com
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="name" className="text-white">Nom Complet</Label>
                    <Input
                      id="name"
                      type="text"
                      value={contactForm.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className="mt-2 bg-gray-800 border-gray-700 text-white placeholder-gray-400"
                      placeholder="Votre nom complet"
                      required
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="email" className="text-white">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={contactForm.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="mt-2 bg-gray-800 border-gray-700 text-white placeholder-gray-400"
                      placeholder="votre@email.com"
                      required
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="phone" className="text-white">Téléphone</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={contactForm.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      className="mt-2 bg-gray-800 border-gray-700 text-white placeholder-gray-400"
                      placeholder="Votre numéro de téléphone"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="message" className="text-white">Message</Label>
                    <Textarea
                      id="message"
                      value={contactForm.message}
                      onChange={(e) => handleInputChange('message', e.target.value)}
                      rows={4}
                      className="mt-2 bg-gray-800 border-gray-700 text-white placeholder-gray-400"
                      placeholder="Décrivez votre projet..."
                      required
                    />
                  </div>
                  
                  <Button
                    type="submit"
                    disabled={submitMessageMutation.isPending}
                    className="w-full bg-yellow-500 hover:bg-yellow-600 text-white py-3 rounded-lg font-medium"
                  >
                    {submitMessageMutation.isPending ? "Envoi en cours..." : "Envoyer le Message"}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* Footer simplifié */}
        <footer className="bg-black text-white py-12">
          <div className="container mx-auto px-4 text-center">
            <p className="text-gray-400">
              © 2024 Nechi Elevateur. Tous droits réservés.
            </p>
          </div>
        </footer>
      </div>

      {editingContent && (
        <EditModal
          isOpen={editModalOpen}
          onClose={handleCloseEdit}
          contentKey={editingContent.key}
          currentContent={editingContent.content}
          title={editingContent.title}
        />
      )}

      <PhotoModal
        isOpen={photoModalOpen}
        onClose={() => setPhotoModalOpen(false)}
        onUpload={handlePhotoUpload}
      />
    </>
  );
}
