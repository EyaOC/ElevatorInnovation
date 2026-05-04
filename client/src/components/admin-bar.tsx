import { useAdminMode } from "@/hooks/use-admin-mode";
import { Button } from "@/components/ui/button";
import { Eye, Save, X, Edit } from "lucide-react";

export function AdminBar() {
  const { isAdminMode, setAdminMode } = useAdminMode();

  if (!isAdminMode) return null;

  return (
    <div className="fixed top-0 left-0 right-0 bg-emerald-500 text-white p-3 z-50 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <Edit className="w-5 h-5" />
          <span className="font-medium">Mode Édition Activé</span>
          <span className="text-sm opacity-75">Cliquez sur les éléments pour les modifier</span>
        </div>
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="sm"
            className="bg-white/20 hover:bg-white/30 text-white"
          >
            <Eye className="w-4 h-4 mr-1" />
            Prévisualiser
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="bg-white/20 hover:bg-white/30 text-white"
          >
            <Save className="w-4 h-4 mr-1" />
            Sauvegarder
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setAdminMode(false)}
            className="bg-red-500 hover:bg-red-600 text-white"
          >
            <X className="w-4 h-4 mr-1" />
            Quitter
          </Button>
        </div>
      </div>
    </div>
  );
}
