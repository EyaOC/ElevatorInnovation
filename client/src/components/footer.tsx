import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useAdminMode } from "@/hooks/use-admin-mode";
import { EditModal } from "./edit-modal";
import { Edit, Facebook, Linkedin, Twitter } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { ContentSection } from "@shared/schema";

export function Footer() {
  const { isAdminMode } = useAdminMode();
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editingContent, setEditingContent] = useState<{ key: string; content: string; title: string } | null>(null);

  const { data: contentSections } = useQuery<ContentSection[]>({
    queryKey: ['/api/content-sections'],
  });

  const footerCopyright = contentSections?.find(s => s.key === 'footer.copyright')?.content || '© 2024 Nechi Elevateur. Tous droits réservés.';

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
      <footer className="bg-gray-900 border-t border-gray-800 py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-4 mb-4 md:mb-0">
              <img 
                src="/attached_assets/Clean Elegant Typography Brand Logo-2_1752601958021.png" 
                alt="Nechi Elevateur Logo" 
                className="w-8 h-8 object-contain"
              />
              <div className="relative">
                <p 
                  className={`text-gray-300 ${isAdminMode ? 'cursor-pointer hover:bg-white/10 p-1 rounded' : ''}`}
                  onClick={() => isAdminMode && handleEdit('footer.copyright', footerCopyright, 'Copyright')}
                >
                  {footerCopyright}
                </p>
                {isAdminMode && (
                  <Button
                    size="sm"
                    onClick={() => handleEdit('footer.copyright', footerCopyright, 'Copyright')}
                    className="absolute -top-2 -right-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full w-6 h-6 p-0"
                  >
                    <Edit className="w-3 h-3" />
                  </Button>
                )}
              </div>
            </div>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>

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
