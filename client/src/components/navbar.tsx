import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Edit, Menu, X, Settings } from "lucide-react";
import { useAdminMode } from "../hooks/use-admin-mode";
import { EditModal } from "./edit-modal";
import { useQuery } from "@tanstack/react-query";
import type { ContentSection } from "@shared/schema";

export function Navbar() {
  const { isAdminMode, toggleAdminMode } = useAdminMode();
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editingContent, setEditingContent] = useState<{ key: string; content: string; title: string } | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { data: contentSections } = useQuery<ContentSection[]>({
    queryKey: ['/api/content-sections'],
  });

  const companyName = contentSections?.find(s => s.key === 'company.name')?.content || 'Nechi Elevateur';

  const handleEdit = (key: string, content: string, title: string) => {
    setEditingContent({ key, content, title });
    setEditModalOpen(true);
  };

  const handleCloseEdit = () => {
    setEditModalOpen(false);
    setEditingContent(null);
  };

  return (
    <>
      <nav className={`bg-white shadow-sm sticky z-40 ${isAdminMode ? 'top-16' : 'top-0'}`}>
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="relative">
                <img 
                  src="/logo-nechi-elevateur.png" 
                  alt="Nechi Elevateur Logo" 
                  className="w-16 h-16 object-contain"
                />
                {isAdminMode && (
                  <Button
                    size="sm"
                    onClick={() => handleEdit('company.name', companyName, 'Nom de l\'entreprise')}
                    className="absolute -top-2 -right-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full w-6 h-6 p-0"
                  >
                    <Edit className="w-3 h-3" />
                  </Button>
                )}
              </div>
              <div className="relative">
                <h1 
                  className={`text-xl font-bold text-gray-900 ${isAdminMode ? 'cursor-pointer hover:bg-gray-100 p-1 rounded' : ''}`}
                  onClick={() => isAdminMode && handleEdit('company.name', companyName, 'Nom de l\'entreprise')}
                >
                  {companyName}
                </h1>
                {isAdminMode && (
                  <Button
                    size="sm"
                    onClick={() => handleEdit('company.name', companyName, 'Nom de l\'entreprise')}
                    className="absolute -top-2 -right-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full w-6 h-6 p-0"
                  >
                    <Edit className="w-3 h-3" />
                  </Button>
                )}
              </div>
            </div>
            
            <div className="hidden md:flex space-x-8">
              <a href="#accueil" className="text-gray-700 hover:text-gray-900 transition-colors">Accueil</a>
              <a href="#services" className="text-gray-700 hover:text-gray-900 transition-colors">Services</a>
              <a href="/realisations" className="text-gray-700 hover:text-gray-900 transition-colors">Réalisations</a>
              <a href="#about" className="text-gray-700 hover:text-gray-900 transition-colors">À Propos</a>
              <a href="#contact" className="text-gray-700 hover:text-gray-900 transition-colors">Contact</a>
            </div>

            {/* Menu Mobile */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-gray-700 hover:text-gray-900"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
            </div>

            <div className="flex items-center space-x-4">
              <Button
                onClick={toggleAdminMode}
                className="hidden md:inline-flex bg-emerald-500 text-white hover:bg-emerald-600"
                size="sm"
              >
                <Settings className="w-4 h-4 mr-2" />
                Mode Édition
              </Button>
            </div>
          </div>

          {/* Menu Mobile Dropdown */}
          {mobileMenuOpen && (
            <div className="md:hidden bg-white border-t border-gray-200 shadow-lg">
              <div className="container mx-auto px-4 py-4 space-y-3">
                <a 
                  href="#accueil" 
                  className="block text-gray-700 hover:text-gray-900 transition-colors py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Accueil
                </a>
                <a 
                  href="#services" 
                  className="block text-gray-700 hover:text-gray-900 transition-colors py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Services
                </a>
                <a 
                  href="/realisations" 
                  className="block text-gray-700 hover:text-gray-900 transition-colors py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Réalisations
                </a>
                <a 
                  href="#about" 
                  className="block text-gray-700 hover:text-gray-900 transition-colors py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  À Propos
                </a>
                <a 
                  href="#contact" 
                  className="block text-gray-700 hover:text-gray-900 transition-colors py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Contact
                </a>
              </div>
            </div>
          )}
        </div>
      </nav>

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
