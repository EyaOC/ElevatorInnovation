import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useAdminMode } from "@/hooks/use-admin-mode";
import { EditModal } from "./edit-modal";
import { PhotoModal } from "./photo-modal";
import { Edit, Image } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import type { ContentSection, Project } from "@shared/schema";

export function ProductsSection() {
  const { isAdminMode } = useAdminMode();
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [photoModalOpen, setPhotoModalOpen] = useState(false);
  const [editingContent, setEditingContent] = useState<{ key: string; content: string; title: string } | null>(null);

  const { data: contentSections } = useQuery<ContentSection[]>({
    queryKey: ['/api/content-sections'],
  });

  const { data: projects } = useQuery<Project[]>({
    queryKey: ['/api/projects'],
  });

  const productsTitle = contentSections?.find(s => s.key === 'products.title')?.content || 'Nos Réalisations';
  const productsSubtitle = contentSections?.find(s => s.key === 'products.subtitle')?.content || 'Découvrez quelques-uns de nos projets récents et nos installations réussies';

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
      <section id="produits" className="py-20 bg-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="relative">
              <h2 
                className={`text-3xl md:text-4xl font-bold text-gray-900 mb-4 ${isAdminMode ? 'cursor-pointer hover:bg-gray-100 p-2 rounded' : ''}`}
                onClick={() => isAdminMode && handleEdit('products.title', productsTitle, 'Titre des produits')}
              >
                {productsTitle}
              </h2>
              {isAdminMode && (
                <Button
                  size="sm"
                  onClick={() => handleEdit('products.title', productsTitle, 'Titre des produits')}
                  className="absolute -top-2 -right-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full w-8 h-8 p-0"
                >
                  <Edit className="w-4 h-4" />
                </Button>
              )}
            </div>
            <div className="relative">
              <p 
                className={`text-xl text-gray-600 max-w-3xl mx-auto ${isAdminMode ? 'cursor-pointer hover:bg-gray-100 p-2 rounded' : ''}`}
                onClick={() => isAdminMode && handleEdit('products.subtitle', productsSubtitle, 'Sous-titre des produits')}
              >
                {productsSubtitle}
              </p>
              {isAdminMode && (
                <Button
                  size="sm"
                  onClick={() => handleEdit('products.subtitle', productsSubtitle, 'Sous-titre des produits')}
                  className="absolute -top-2 -right-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full w-8 h-8 p-0"
                >
                  <Edit className="w-4 h-4" />
                </Button>
              )}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {projects?.slice(0, 3).map((project, index) => (
              <div key={project.id} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow relative">
                <div className="relative">
                  <img 
                    src={project.imageUrl || "https://images.unsplash.com/photo-1543373014-cfe4f4bc1cdf?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"} 
                    alt={project.title}
                    className="w-full h-48 object-cover"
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
                
                <div className="p-4 sm:p-6">
                  <div className="relative">
                    <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3">{project.title}</h3>
                  </div>
                  <div className="relative">
                    <p className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-4">{project.description}</p>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-0">
                    <span className="text-xs sm:text-sm text-gray-500">{project.status}</span>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="text-blue-700 hover:text-blue-800 text-xs sm:text-sm"
                      onClick={() => {
                        window.location.href = "/realisations";
                        setTimeout(() => {
                          window.scrollTo(0, 0);
                        }, 100);
                      }}
                    >
                      Voir détails →
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button 
              className="bg-gray-900 hover:bg-black text-white px-8 py-3 rounded-lg font-medium"
              onClick={() => {
                window.location.href = "/realisations";
                setTimeout(() => {
                  window.scrollTo(0, 0);
                }, 100);
              }}
            >
              Voir Tous Nos Projets
            </Button>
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
