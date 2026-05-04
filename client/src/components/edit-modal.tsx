import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Save, X } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface EditModalProps {
  isOpen: boolean;
  onClose: () => void;
  contentKey: string;
  currentContent: string;
  title: string;
}

export function EditModal({ isOpen, onClose, contentKey, currentContent, title }: EditModalProps) {
  const [content, setContent] = useState(currentContent);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const updateContentMutation = useMutation({
    mutationFn: async (newContent: string) => {
      const response = await apiRequest("PUT", `/api/content-sections/${contentKey}`, {
        content: newContent,
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/content-sections'] });
      toast({
        title: "Succès",
        description: "Le contenu a été mis à jour avec succès",
      });
      onClose();
    },
    onError: () => {
      toast({
        title: "Erreur",
        description: "Impossible de mettre à jour le contenu",
        variant: "destructive",
      });
    },
  });

  const handleSave = () => {
    updateContentMutation.mutate(content);
  };

  const handleClose = () => {
    setContent(currentContent);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Modifier le Contenu</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <div>
            <Label htmlFor="content">Contenu</Label>
            <Textarea
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={4}
              placeholder="Entrez votre contenu..."
              className="mt-2"
            />
          </div>
          
          <div className="flex justify-end space-x-4">
            <Button
              variant="outline"
              onClick={handleClose}
              disabled={updateContentMutation.isPending}
            >
              <X className="w-4 h-4 mr-2" />
              Annuler
            </Button>
            <Button
              onClick={handleSave}
              disabled={updateContentMutation.isPending}
              className="bg-emerald-500 hover:bg-emerald-600"
            >
              <Save className="w-4 h-4 mr-2" />
              {updateContentMutation.isPending ? "Sauvegarde..." : "Sauvegarder"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
