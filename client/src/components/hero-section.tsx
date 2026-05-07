import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useAdminMode } from "@/hooks/use-admin-mode";
import { EditModal } from "./edit-modal";
import { PhotoModal } from "./photo-modal";
import { Edit, Image } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { ContentSection } from "@shared/schema";

export function HeroSection() {
  const { isAdminMode } = useAdminMode();
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [photoModalOpen, setPhotoModalOpen] = useState(false);
  const [editingContent, setEditingContent] = useState<{ key: string; content: string; title: string } | null>(null);

  const { data: contentSections } = useQuery<ContentSection[]>({
    queryKey: ['/api/content-sections'],
  });

  const heroTitle = contentSections?.find(s => s.key === 'hero.title')?.content || 'Fabricant d\'Ascenseurs\nde Qualité';
  const heroSubtitle = contentSections?.find(s => s.key === 'hero.subtitle')?.content || 'Spécialistes en fabrication d\'ascenseurs, monte-charges et toits ouvrants depuis plus de 20 ans. Nous offrons des solutions de transport vertical adaptées à vos besoins.';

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
      <section id="accueil" className="relative bg-gradient-to-r from-gray-900 to-black text-white py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="space-y-6">
              <div className="relative">
                <h2 
                  className={`text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight tracking-wide ${isAdminMode ? 'cursor-pointer hover:bg-white/10 p-2 rounded' : ''}`}
                  style={{ fontFamily: 'Georgia, serif', textShadow: '2px 2px 4px rgba(0,0,0,0.3)' }}
                  onClick={() => isAdminMode && handleEdit('hero.title', heroTitle, 'Titre principal')}
                >
                  {heroTitle.split('\n').map((line, index) => (
                    <span key={index}>
                      {line}
                      {index === 1 && <span className="text-yellow-400">de Qualité</span>}
                      {index < heroTitle.split('\n').length - 1 && <br />}
                    </span>
                  ))}
                </h2>
                {isAdminMode && (
                  <Button
                    size="sm"
                    onClick={() => handleEdit('hero.title', heroTitle, 'Titre principal')}
                    className="absolute -top-2 -right-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full w-8 h-8 p-0"
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                )}
              </div>
              
              <div className="relative">
                <p 
                  className={`text-base md:text-lg lg:text-xl text-gray-200 mb-6 md:mb-8 ${isAdminMode ? 'cursor-pointer hover:bg-white/10 p-2 rounded' : ''}`}
                  onClick={() => isAdminMode && handleEdit('hero.subtitle', heroSubtitle, 'Sous-titre principal')}
                >
                  {heroSubtitle}
                </p>
                {isAdminMode && (
                  <Button
                    size="sm"
                    onClick={() => handleEdit('hero.subtitle', heroSubtitle, 'Sous-titre principal')}
                    className="absolute -top-2 -right-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full w-8 h-8 p-0"
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                )}
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4">
                <Button 
                  className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 sm:px-8 py-2 sm:py-3 rounded-lg font-medium text-sm sm:text-base"
                  onClick={() => {
                    const element = document.getElementById('contact');
                    element?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Demander un Devis
                </Button>
                <Button 
                  variant="ghost" 
                  size="lg"
                  className="text-white hover:text-blue-700 bg-white hover:bg-gray-100 px-6 sm:px-8 py-2 sm:py-3 rounded-lg font-medium text-sm sm:text-base"
                  onClick={() => {
                    window.location.href = "/realisations";
                  }}
                >
                  Nos Réalisations
                </Button>
              </div>
            </div>
            
            <div className="relative">
              <video 
                src="/videos/hero-video.mp4"
                autoPlay
                muted
                loop
                playsInline
                className="rounded-xl shadow-2xl w-full h-auto object-cover"
                style={{ maxHeight: '600px' }}
              >
                Votre navigateur ne supporte pas les vidéos HTML5.
              </video>
              {isAdminMode && (
                <Button
                  onClick={() => setPhotoModalOpen(true)}
                  className="absolute top-4 right-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg px-3 py-2 text-sm"
                >
                  <Image className="w-4 h-4 mr-1" />
                  Remplacer Vidéo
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
