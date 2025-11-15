import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { ArrowLeft, Plus, Trash2, Upload } from 'lucide-react';
import { toast } from 'sonner';
import { z } from 'zod';

const mixSchema = z.object({
  title: z.string().trim().min(2).max(200),
  description: z.string().trim().max(1000).optional(),
});

interface Mix {
  id: string;
  title: string;
  description: string | null;
  file_url: string;
  created_at: string;
}

const AdminMixes = () => {
  const navigate = useNavigate();
  const { user, isAdmin } = useAuth();
  const [mixes, setMixes] = useState<Mix[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
  });
  const [audioFile, setAudioFile] = useState<File | null>(null);

  useEffect(() => {
    if (!isAdmin) {
      navigate('/');
      return;
    }
    fetchMixes();
  }, [isAdmin, navigate]);

  const fetchMixes = async () => {
    try {
      const { data, error } = await supabase
        .from('mixes')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setMixes(data || []);
    } catch (error) {
      toast.error('Erreur lors du chargement des mix');
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      
      // Validate file type
      if (!file.type.includes('audio')) {
        toast.error('Veuillez sélectionner un fichier audio (MP3, WAV, etc.)');
        return;
      }
      
      // Validate file size (50MB max)
      if (file.size > 50 * 1024 * 1024) {
        toast.error('Le fichier est trop volumineux (maximum 50MB)');
        return;
      }
      
      setAudioFile(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!audioFile) {
      toast.error('Veuillez sélectionner un fichier audio');
      return;
    }

    try {
      mixSchema.parse(formData);
    } catch (error) {
      if (error instanceof z.ZodError) {
        toast.error(error.errors[0].message);
        return;
      }
    }

    setUploading(true);

    try {
      // Upload file to storage
      const fileExt = audioFile.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
      const filePath = `${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('mixes')
        .upload(filePath, audioFile);

      if (uploadError) throw uploadError;

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from('mixes')
        .getPublicUrl(filePath);

      // Insert mix record
      const { error: insertError } = await supabase.from('mixes').insert({
        title: formData.title,
        description: formData.description || null,
        file_path: filePath,
        file_url: publicUrl,
        uploaded_by: user!.id,
      });

      if (insertError) throw insertError;

      toast.success('Mix ajouté avec succès !');
      setFormData({ title: '', description: '' });
      setAudioFile(null);
      setDialogOpen(false);
      fetchMixes();
    } catch (error) {
      toast.error('Erreur lors de l\'ajout du mix');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (mix: Mix) => {
    try {
      // Delete from storage
      const { error: storageError } = await supabase.storage
        .from('mixes')
        .remove([mix.file_url.split('/').pop()!]);

      if (storageError) throw storageError;

      // Delete from database
      const { error: dbError } = await supabase
        .from('mixes')
        .delete()
        .eq('id', mix.id);

      if (dbError) throw dbError;

      toast.success('Mix supprimé');
      fetchMixes();
    } catch (error) {
      toast.error('Erreur lors de la suppression');
    }
  };

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <Button 
          variant="ghost" 
          onClick={() => navigate('/admin')}
          className="mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Retour au panel admin
        </Button>

        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Gestion des Mix</h1>
            <p className="text-muted-foreground">
              Uploadez et gérez vos fichiers audio
            </p>
          </div>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Ajouter un mix
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Nouveau mix</DialogTitle>
                <DialogDescription>
                  Uploadez un nouveau fichier audio (MP3, WAV, etc.)
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Titre</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                    maxLength={200}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description (optionnel)</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    maxLength={1000}
                    rows={3}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="audio">Fichier audio</Label>
                  <Input
                    id="audio"
                    type="file"
                    accept="audio/*"
                    onChange={handleFileChange}
                    required
                  />
                  {audioFile && (
                    <p className="text-sm text-muted-foreground">
                      {audioFile.name} ({(audioFile.size / 1024 / 1024).toFixed(2)} MB)
                    </p>
                  )}
                </div>
                <Button type="submit" className="w-full" disabled={uploading}>
                  {uploading ? (
                    <>
                      <Upload className="w-4 h-4 mr-2 animate-pulse" />
                      Upload en cours...
                    </>
                  ) : (
                    <>
                      <Upload className="w-4 h-4 mr-2" />
                      Uploader
                    </>
                  )}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Chargement...</p>
          </div>
        ) : mixes.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">Aucun mix uploadé</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {mixes.map((mix) => (
              <Card key={mix.id}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <CardTitle>{mix.title}</CardTitle>
                      {mix.description && (
                        <CardDescription className="mt-2">
                          {mix.description}
                        </CardDescription>
                      )}
                    </div>
                    <Button
                      variant="destructive"
                      size="icon"
                      onClick={() => handleDelete(mix)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Ajouté le {new Date(mix.created_at).toLocaleDateString('fr-FR')}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminMixes;
