import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useAdminMode } from "@/hooks/use-admin-mode";
import { EditModal } from "./edit-modal";
import { Edit, Building, Package, Home, Check } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { ContentSection, Service } from "@shared/schema";

export function ServicesSection() {
  const { isAdminMode } = useAdminMode();
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editingContent, setEditingContent] = useState<{ key: string; content: string; title: string } | null>(null);

  const { data: contentSections } = useQuery<ContentSection[]>({
    queryKey: ['/api/content-sections'],
  });

  const { data: services } = useQuery<Service[]>({
    queryKey: ['/api/services'],
  });

  const servicesTitle = contentSections?.find(s => s.key === 'services.title')?.content || 'Nos Services';
  const servicesSubtitle = contentSections?.find(s => s.key === 'services.subtitle')?.content || 'Découvrez notre gamme complète de services pour tous vos besoins en transport vertical';

  const handleEdit = (key: string, content: string, title: string) => {
    setEditingContent({ key, content, title });
    setEditModalOpen(true);
  };

  const handleCloseEdit = () => {
    setEditModalOpen(false);
    setEditingContent(null);
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'fas fa-building':
        return <Building className="w-8 h-8" />;
      case 'fas fa-boxes':
        return <Package className="w-8 h-8" />;
      case 'fas fa-home':
        return <Home className="w-8 h-8" />;
      default:
        return <Building className="w-8 h-8" />;
    }
  };

  const getIconColor = (index: number) => {
    const colors = ['bg-gray-900', 'bg-yellow-500', 'bg-slate-600'];
    return colors[index % colors.length];
  };

  return (
    <>
      <section id="services" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="relative">
              <h2 
                className={`text-3xl md:text-4xl font-bold text-gray-900 mb-4 ${isAdminMode ? 'cursor-pointer hover:bg-gray-100 p-2 rounded' : ''}`}
                onClick={() => isAdminMode && handleEdit('services.title', servicesTitle, 'Titre des services')}
              >
                {servicesTitle}
              </h2>
              {isAdminMode && (
                <Button
                  size="sm"
                  onClick={() => handleEdit('services.title', servicesTitle, 'Titre des services')}
                  className="absolute -top-2 -right-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full w-8 h-8 p-0"
                >
                  <Edit className="w-4 h-4" />
                </Button>
              )}
            </div>
            <div className="relative">
              <p 
                className={`text-xl text-gray-600 max-w-3xl mx-auto ${isAdminMode ? 'cursor-pointer hover:bg-gray-100 p-2 rounded' : ''}`}
                onClick={() => isAdminMode && handleEdit('services.subtitle', servicesSubtitle, 'Sous-titre des services')}
              >
                {servicesSubtitle}
              </p>
              {isAdminMode && (
                <Button
                  size="sm"
                  onClick={() => handleEdit('services.subtitle', servicesSubtitle, 'Sous-titre des services')}
                  className="absolute -top-2 -right-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full w-8 h-8 p-0"
                >
                  <Edit className="w-4 h-4" />
                </Button>
              )}
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services?.map((service, index) => (
              <div key={service.id} className="bg-gray-50 rounded-xl p-8 hover:shadow-lg transition-shadow relative">
                <div className={`w-16 h-16 ${getIconColor(index)} rounded-lg flex items-center justify-center text-white text-2xl mb-6`}>
                  {getIcon(service.icon)}
                </div>
                
                <div className="relative">
                  <h3 className="text-xl font-semibold mb-4">{service.title}</h3>
                </div>
                
                <div className="relative">
                  <p className="text-gray-600 mb-6">{service.description}</p>
                </div>
                
                <ul className="space-y-2 text-sm text-gray-600">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <Check className="w-4 h-4 text-emerald-500 mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
                
                {isAdminMode && (
                  <Button
                    className="absolute top-4 right-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg px-3 py-2 text-sm"
                  >
                    <Edit className="w-4 h-4 mr-1" />
                    Modifier
                  </Button>
                )}
              </div>
            ))}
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
