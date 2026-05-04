import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAdminMode } from "@/hooks/use-admin-mode";
import { EditModal } from "./edit-modal";
import { Edit, MapPin, Phone, Mail } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import type { ContentSection, ContactInfo } from "@shared/schema";

export function ContactSection() {
  const { isAdminMode } = useAdminMode();
  const [editModalOpen, setEditModalOpen] = useState(false);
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

  const { data: contentSections } = useQuery<ContentSection[]>({
    queryKey: ['/api/content-sections'],
  });

  const { data: contactInfo } = useQuery<ContactInfo>({
    queryKey: ['/api/contact-info'],
  });

  const contactTitle = contentSections?.find(s => s.key === 'contact.title')?.content || 'Contactez-Nous';
  const contactSubtitle = contentSections?.find(s => s.key === 'contact.subtitle')?.content || 'Prêt à démarrer votre projet ? Contactez-nous pour un devis personnalisé';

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

  const handleEdit = (key: string, content: string, title: string) => {
    setEditingContent({ key, content, title });
    setEditModalOpen(true);
  };

  const handleCloseEdit = () => {
    setEditModalOpen(false);
    setEditingContent(null);
  };

  const handleInputChange = (field: string, value: string) => {
    setContactForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (contactForm.name && contactForm.email && contactForm.message) {
      submitMessageMutation.mutate(contactForm);
    }
  };

  return (
    <>
      <section id="contact" className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="relative">
              <h2 
                className={`text-3xl md:text-4xl font-bold mb-4 ${isAdminMode ? 'cursor-pointer hover:bg-white/10 p-2 rounded' : ''}`}
                onClick={() => isAdminMode && handleEdit('contact.title', contactTitle, 'Titre Contact')}
              >
                {contactTitle}
              </h2>
              {isAdminMode && (
                <Button
                  size="sm"
                  onClick={() => handleEdit('contact.title', contactTitle, 'Titre Contact')}
                  className="absolute -top-2 -right-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full w-8 h-8 p-0"
                >
                  <Edit className="w-4 h-4" />
                </Button>
              )}
            </div>
            <div className="relative">
              <p 
                className={`text-xl text-gray-300 max-w-3xl mx-auto ${isAdminMode ? 'cursor-pointer hover:bg-white/10 p-2 rounded' : ''}`}
                onClick={() => isAdminMode && handleEdit('contact.subtitle', contactSubtitle, 'Sous-titre Contact')}
              >
                {contactSubtitle}
              </p>
              {isAdminMode && (
                <Button
                  size="sm"
                  onClick={() => handleEdit('contact.subtitle', contactSubtitle, 'Sous-titre Contact')}
                  className="absolute -top-2 -right-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full w-8 h-8 p-0"
                >
                  <Edit className="w-4 h-4" />
                </Button>
              )}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-semibold mb-6">Informations de Contact</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gray-700 rounded-lg flex items-center justify-center">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div className="relative">
                    <p 
                      className={`text-gray-300 ${isAdminMode ? 'cursor-pointer hover:bg-white/10 p-1 rounded' : ''}`}
                      onClick={() => isAdminMode && contactInfo && handleEdit('contact.address', contactInfo.address, 'Adresse')}
                    >
                      {contactInfo?.address || "AV Habib Bourguiba, Beni Khiar, Tunisia"}
                    </p>
                    {isAdminMode && (
                      <Button
                        size="sm"
                        onClick={() => contactInfo && handleEdit('contact.address', contactInfo.address, 'Adresse')}
                        className="absolute -top-2 -right-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full w-6 h-6 p-0"
                      >
                        <Edit className="w-3 h-3" />
                      </Button>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gray-700 rounded-lg flex items-center justify-center">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div className="relative">
                    <p 
                      className={`text-gray-300 ${isAdminMode ? 'cursor-pointer hover:bg-white/10 p-1 rounded' : ''}`}
                      onClick={() => isAdminMode && contactInfo && handleEdit('contact.phone', contactInfo.phone, 'Téléphone')}
                    >
                      {contactInfo?.phone || "+216 98 202 411"}
                    </p>
                    {isAdminMode && (
                      <Button
                        size="sm"
                        onClick={() => contactInfo && handleEdit('contact.phone', contactInfo.phone, 'Téléphone')}
                        className="absolute -top-2 -right-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full w-6 h-6 p-0"
                      >
                        <Edit className="w-3 h-3" />
                      </Button>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gray-700 rounded-lg flex items-center justify-center">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div className="relative">
                    <p 
                      className={`text-gray-300 ${isAdminMode ? 'cursor-pointer hover:bg-white/10 p-1 rounded' : ''}`}
                      onClick={() => isAdminMode && contactInfo && handleEdit('contact.email', contactInfo.email, 'Email')}
                    >
                      {contactInfo?.email || "nechielevateur@gmail.com"}
                    </p>
                    {isAdminMode && (
                      <Button
                        size="sm"
                        onClick={() => contactInfo && handleEdit('contact.email', contactInfo.email, 'Email')}
                        className="absolute -top-2 -right-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full w-6 h-6 p-0"
                      >
                        <Edit className="w-3 h-3" />
                      </Button>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="mt-8">
                <h4 className="text-lg font-semibold mb-4">Heures d'Ouverture</h4>
                <div className="space-y-2 text-gray-300">
                  <div className="flex justify-between">
                    <span>Lundi - Vendredi</span>
                    <span>8h00 - 18h00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Samedi</span>
                    <span>9h00 - 16h00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Dimanche</span>
                    <span>Fermé</span>
                  </div>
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
                  <Label htmlFor="projectType" className="text-white">Type de Projet</Label>
                  <Select value={contactForm.projectType} onValueChange={(value) => handleInputChange('projectType', value)}>
                    <SelectTrigger className="mt-2 bg-gray-800 border-gray-700 text-white">
                      <SelectValue placeholder="Sélectionnez un type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ascenseur">Ascenseur</SelectItem>
                      <SelectItem value="monte-charge">Monte-charge</SelectItem>
                      <SelectItem value="toit-ouvrant">Toit ouvrant</SelectItem>
                      <SelectItem value="maintenance">Maintenance</SelectItem>
                    </SelectContent>
                  </Select>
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

      {editingContent && (
        <EditModal
          isOpen={editModalOpen}
          onClose={handleCloseEdit}
          contentKey={editingContent.key}
          currentContent={editingContent.content}
          title={editingContent.title}
        />
      )}
    </>
  );
}
