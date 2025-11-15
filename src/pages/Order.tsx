import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { useAuth } from '@/contexts/AuthContext';
import { ArrowLeft, Music, Users, PartyPopper, Briefcase, Heart } from 'lucide-react';
import { z } from 'zod';
import Card3D from '@/components/Card3D';

const orderSchema = z.object({
  name: z.string().trim().min(2).max(100),
  description: z.string().trim().min(10).max(1000),
  eventDate: z.string(),
  eventTime: z.string(),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().min(8).max(20),
  eventType: z.string().min(1, "Sélectionnez un type d'événement"),
  guestCount: z.string().optional(),
});

const Order = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    eventDate: '',
    eventTime: '',
    email: '',
    phone: '',
    eventType: '',
    guestCount: '',
  });

  const eventTypes = [
    { value: 'wedding', label: 'Mariage', icon: Heart },
    { value: 'birthday', label: 'Anniversaire', icon: PartyPopper },
    { value: 'corporate', label: 'Événement Corporate', icon: Briefcase },
    { value: 'party', label: 'Soirée Privée', icon: Users },
    { value: 'club', label: 'Club/Bar', icon: Music },
  ];

  useEffect(() => {
    if (!user) {
      toast.error('Vous devez être connecté pour passer une commande');
      navigate('/auth');
    }
  }, [user, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      orderSchema.parse(formData);
    } catch (error) {
      if (error instanceof z.ZodError) {
        toast.error(error.errors[0].message);
        return;
      }
    }

    setLoading(true);

    try {
      const { error } = await supabase.from('orders').insert({
        user_id: user!.id,
        name: formData.name,
        description: `[${formData.eventType}] ${formData.description}${formData.guestCount ? ` | ${formData.guestCount} invités` : ''}`,
        event_date: formData.eventDate,
        event_time: formData.eventTime,
        email: formData.email,
        phone: formData.phone,
      });

      if (error) throw error;

      toast.success('Commande envoyée avec succès ! Nous vous contacterons bientôt.');
      setFormData({
        name: '',
        description: '',
        eventDate: '',
        eventTime: '',
        email: '',
        phone: '',
        eventType: '',
        guestCount: '',
      });
      navigate('/');
    } catch (error) {
      toast.error('Erreur lors de l\'envoi de la commande');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="container mx-auto max-w-3xl">
        <Button 
          variant="ghost" 
          onClick={() => navigate('/')}
          className="mb-6 hover-lift"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Retour
        </Button>

        <Card3D className="mb-8">
          <Card className="border-2">
            <CardHeader>
              <CardTitle className="text-3xl">Réserver PHILO DEEJAY</CardTitle>
              <CardDescription className="text-base">
                Transformez votre événement en une expérience musicale inoubliable
              </CardDescription>
            </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Type d'événement */}
              <div className="space-y-2">
                <Label htmlFor="eventType">Type d'événement *</Label>
                <Select value={formData.eventType} onValueChange={(value) => setFormData({ ...formData, eventType: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionnez le type d'événement" />
                  </SelectTrigger>
                  <SelectContent>
                    {eventTypes.map((type) => {
                      const Icon = type.icon;
                      return (
                        <SelectItem key={type.value} value={type.value}>
                          <div className="flex items-center gap-2">
                            <Icon className="w-4 h-4" />
                            {type.label}
                          </div>
                        </SelectItem>
                      );
                    })}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Votre nom *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    maxLength={100}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="guestCount">Nombre d'invités (optionnel)</Label>
                  <Input
                    id="guestCount"
                    type="number"
                    value={formData.guestCount}
                    onChange={(e) => setFormData({ ...formData, guestCount: e.target.value })}
                    min="1"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description de l'événement *</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  required
                  maxLength={1000}
                  rows={4}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="eventDate">Date</Label>
                  <Input
                    id="eventDate"
                    type="date"
                    value={formData.eventDate}
                    onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="eventTime">Heure</Label>
                  <Input
                    id="eventTime"
                    type="time"
                    value={formData.eventTime}
                    onChange={(e) => setFormData({ ...formData, eventTime: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  maxLength={255}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Téléphone *</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                  minLength={8}
                  maxLength={20}
                />
              </div>

              <Button
                type="submit" 
                className="w-full btn-3d text-lg py-6" 
                disabled={loading}
              >
                {loading ? 'Envoi en cours...' : '🎵 Envoyer ma demande'}
              </Button>
              
              <p className="text-xs text-muted-foreground text-center">
                Réponse sous 24h • Devis gratuit • Sans engagement
              </p>
            </form>
          </CardContent>
        </Card>
        </Card3D>
      </div>
    </div>
  );
};

export default Order;
