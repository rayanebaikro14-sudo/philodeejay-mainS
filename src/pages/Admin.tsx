import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, ShoppingCart, Calendar, Music, ArrowLeft, MessageCircle } from 'lucide-react';
import { toast } from 'sonner';

const Admin = () => {
  const navigate = useNavigate();
  const { user, isAdmin, loading } = useAuth();

  useEffect(() => {
    if (!loading && (!user || !isAdmin)) {
      toast.error('Accès non autorisé');
      navigate('/');
    }
  }, [user, isAdmin, loading, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Chargement...</p>
      </div>
    );
  }

  if (!isAdmin) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <Button 
          variant="ghost" 
          onClick={() => navigate('/')}
          className="mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Retour
        </Button>

        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Panel Administrateur</h1>
          <p className="text-muted-foreground">
            Gérez votre site et vos contenus
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card 
            className="cursor-pointer hover:shadow-lg transition-shadow"
            onClick={() => navigate('/admin/users')}
          >
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-3 bg-primary text-primary-foreground rounded-lg">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <CardTitle>Utilisateurs</CardTitle>
                  <CardDescription>Gérer les comptes utilisateurs</CardDescription>
                </div>
              </div>
            </CardHeader>
          </Card>

          <Card 
            className="cursor-pointer hover:shadow-lg transition-shadow"
            onClick={() => navigate('/admin/orders')}
          >
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-3 bg-primary text-primary-foreground rounded-lg">
                  <ShoppingCart className="w-6 h-6" />
                </div>
                <div>
                  <CardTitle>Commandes</CardTitle>
                  <CardDescription>Voir et gérer les commandes</CardDescription>
                </div>
              </div>
            </CardHeader>
          </Card>

          <Card 
            className="cursor-pointer hover:shadow-lg transition-shadow"
            onClick={() => navigate('/admin/calendar')}
          >
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-3 bg-primary text-primary-foreground rounded-lg">
                  <Calendar className="w-6 h-6" />
                </div>
                <div>
                  <CardTitle>Calendrier</CardTitle>
                  <CardDescription>Gérer les événements à venir</CardDescription>
                </div>
              </div>
            </CardHeader>
          </Card>

          <Card 
            className="cursor-pointer hover:shadow-lg transition-shadow"
            onClick={() => navigate('/admin/mixes')}
          >
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-3 bg-primary text-primary-foreground rounded-lg">
                  <Music className="w-6 h-6" />
                </div>
                <div>
                  <CardTitle>Mix</CardTitle>
                  <CardDescription>Uploader et gérer les mix audio</CardDescription>
                </div>
              </div>
            </CardHeader>
          </Card>

          <Card 
            className="cursor-pointer hover:shadow-lg transition-shadow"
            onClick={() => navigate('/admin/messages')}
          >
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-3 bg-primary text-primary-foreground rounded-lg">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <CardTitle>Messages</CardTitle>
                  <CardDescription>Gérer les conversations visiteurs</CardDescription>
                </div>
              </div>
            </CardHeader>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Admin;
