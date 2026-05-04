import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useAdminMode } from "@/hooks/use-admin-mode";
import { EditModal } from "./edit-modal";
import { PhotoModal } from "./photo-modal";
import { Edit, Image } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { ContentSection } from "@shared/schema";

export function AboutSection() {
  const { isAdminMode } = useAdminMode();
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [photoModalOpen, setPhotoModalOpen] = useState(false);
  const [editingContent, setEditingContent] = useState<{ key: string; content: string; title: string } | null>(null);

  const { data: contentSections } = useQuery<ContentSection[]>({
    queryKey: ['/api/content-sections'],
  });

  const aboutTitle = contentSections?.find(s => s.key === 'about.title')?.content || 'À Propos de Nechi Elevateur';
  const aboutDescription = contentSections?.find(s => s.key === 'about.description')?.content || 'Depuis plus de 20 ans, Nechi Elevateur s\'impose comme un leader dans la fabrication et l\'installation d\'ascenseurs, monte-charges et systèmes de toits ouvrants. Notre expertise technique et notre engagement envers la qualité nous permettent de livrer des solutions fiables et durables.';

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
    // TODO: Implement photo upload functionality
  };

  return (
    <>
      <section id="about" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="relative">
                <h2 
                  className={`text-3xl md:text-4xl font-bold text-gray-900 mb-6 ${isAdminMode ? 'cursor-pointer hover:bg-gray-100 p-2 rounded' : ''}`}
                  onClick={() => isAdminMode && handleEdit('about.title', aboutTitle, 'Titre À Propos')}
                >
                  {aboutTitle}
                </h2>
                {isAdminMode && (
                  <Button
                    size="sm"
                    onClick={() => handleEdit('about.title', aboutTitle, 'Titre À Propos')}
                    className="absolute -top-2 -right-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full w-8 h-8 p-0"
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                )}
              </div>
              
              <div className="relative">
                <p 
                  className={`text-gray-600 mb-6 text-lg ${isAdminMode ? 'cursor-pointer hover:bg-gray-100 p-2 rounded' : ''}`}
                  onClick={() => isAdminMode && handleEdit('about.description', aboutDescription, 'Description À Propos')}
                >
                  {aboutDescription}
                </p>
                {isAdminMode && (
                  <Button
                    size="sm"
                    onClick={() => handleEdit('about.description', aboutDescription, 'Description À Propos')}
                    className="absolute -top-2 -right-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full w-8 h-8 p-0"
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                )}
              </div>

              <div className="grid grid-cols-2 gap-8 mb-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-gray-900 mb-2">500+</div>
                  <div className="text-gray-600">Projets Réalisés</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-gray-900 mb-2">20+</div>
                  <div className="text-gray-600">Années d'Expérience</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-gray-900 mb-2">50+</div>
                  <div className="text-gray-600">Clients Satisfaits</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-gray-900 mb-2">24/7</div>
                  <div className="text-gray-600">Support Client</div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="bg-gray-900 hover:bg-black text-white px-6 py-3 rounded-lg font-medium">
                  En Savoir Plus
                </Button>
                <Button variant="outline" className="border-2 border-gray-900 hover:bg-gray-900 hover:text-white text-gray-900 px-6 py-3 rounded-lg font-medium">
                  Télécharger Brochure
                </Button>
              </div>
            </div>

            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="Équipe technique Nechi Elevateur" 
                className="rounded-xl shadow-lg w-full h-auto"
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

      <PhotoModal
        isOpen={photoModalOpen}
        onClose={() => setPhotoModalOpen(false)}
        onUpload={handlePhotoUpload}
      />
    </>
  );
}
