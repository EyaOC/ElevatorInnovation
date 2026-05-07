import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { MapPin, Phone, Mail, Edit } from "lucide-react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useAdminMode } from "../hooks/use-admin-mode";
import { EditModal } from "./edit-modal";
import { useToast } from "../hooks/use-toast";

interface ContactForm {
  name: string;
  email: string;
  message: string;
}

export function ContactSection() {
  const { isAdminMode } = useAdminMode();
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editingContent, setEditingContent] = useState<{ key: string; content: string; title: string } | null>(null);
  const [contactForm, setContactForm] = useState<ContactForm>({
    name: "",
    email: "",
    message: "",
  });

  const { toast } = useToast();

  const { data: contentSections } = useQuery({
    queryKey: ['/api/content-sections'],
  });

  const { data: contactInfo } = useQuery({
    queryKey: ['/api/contact-info'],
  });

  const contactTitle = contentSections?.find(s => s.key === 'contact.title')?.content || 'Contactez-Nous';
  const contactSubtitle = contentSections?.find(s => s.key === 'contact.subtitle')?.content || 'Nous sommes à votre disposition pour tous vos projets d\'ascenseurs et monte-charges';

  const handleEdit = (key: string, content: string, title: string) => {
    setEditingContent({ key, content, title });
    setEditModalOpen(true);
  };

  const handleCloseEdit = () => {
    setEditModalOpen(false);
    setEditingContent(null);
  };

  const handleInputChange = (field: keyof ContactForm, value: string) => {
    setContactForm(prev => ({ ...prev, [field]: value }));
  };

  const submitMessageMutation = useMutation({
    mutationFn: async (data: ContactForm) => {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error('Failed to send message');
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Message envoyé",
        description: "Votre message a été envoyé avec succès. Nous vous contacterons bientôt.",
      });
      setContactForm({ name: "", email: "", message: "" });
    },
    onError: () => {
      toast({
        title: "Erreur",
        description: "Une erreur est survenue. Veuillez réessayer.",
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

  return (
    <>
      <section id="contact" className="py-16 sm:py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 sm:mb-16">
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

          <div className="grid md:grid-cols-2 gap-8 md:gap-12">
            <div>
              <div className="bg-gray-800 rounded-xl p-6 sm:p-8">
                <h3 className="text-lg md:text-xl font-semibold mb-4 md:mb-6 text-white">Coordonnées</h3>
                <div className="space-y-3 md:space-y-4">
                  <div className="flex items-center space-x-2 md:space-x-3">
                    <MapPin className="w-4 h-4 md:w-5 md:h-5 text-yellow-400" />
                    <span className="text-sm md:text-base">{contactInfo?.address || "Tunis, Tunisie"}</span>
                  </div>
                  <div className="flex items-center space-x-2 md:space-x-3">
                    <Phone className="w-4 h-4 md:w-5 md:h-5 text-yellow-400" />
                    <span className="text-sm md:text-base">{contactInfo?.phone || "+216 12 345 678"}</span>
                  </div>
                  <div className="flex items-center space-x-2 md:space-x-3">
                    <Mail className="w-4 h-4 md:w-5 md:h-5 text-yellow-400" />
                    <span className="text-sm md:text-base">{contactInfo?.email || "nechielevateur@gmail.com"}</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <form onSubmit={handleSubmit} className="bg-gray-800 rounded-xl p-6 sm:p-8">
                <h3 className="text-lg md:text-xl font-semibold mb-4 md:mb-6 text-white">Envoyer un message</h3>
                <div>
                  <Label htmlFor="name" className="text-white">Nom Complet</Label>
                  <Input
                    id="name"
                    type="text"
                    value={contactForm.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className="mt-2 bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                    placeholder="Votre nom complet"
                    required
                  />
                </div>
                
                <div className="mt-4">
                  <Label htmlFor="email" className="text-white">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={contactForm.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="mt-2 bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                    placeholder="votre@email.com"
                    required
                  />
                </div>
                
                <div className="mt-4">
                  <Label htmlFor="message" className="text-white">Message</Label>
                  <textarea
                    id="message"
                    value={contactForm.message}
                    onChange={(e) => handleInputChange('message', e.target.value)}
                    className="mt-2 w-full bg-gray-700 border-gray-600 text-white placeholder-gray-400 rounded-lg p-3 h-32 resize-none"
                    placeholder="Décrivez votre projet..."
                    required
                  />
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full mt-6 bg-yellow-500 hover:bg-yellow-600 text-white"
                  disabled={submitMessageMutation.isPending}
                >
                  {submitMessageMutation.isPending ? 'Envoi...' : 'Envoyer le message'}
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
