import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { ArrowLeft, Calendar as CalendarIcon, Clock, MapPin, Music } from 'lucide-react';
import { toast } from 'sonner';
import Card3D from '@/components/Card3D';

interface Event {
  id: string;
  title: string;
  description: string | null;
  event_date: string;
  event_time: string;
  created_at: string;
}

const Events = () => {
  const navigate = useNavigate();
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const { data, error } = await supabase
        .from('events')
        .select('*')
        .gte('event_date', new Date().toISOString().split('T')[0])
        .order('event_date', { ascending: true })
        .order('event_time', { ascending: true });

      if (error) throw error;
      setEvents(data || []);
    } catch (error) {
      toast.error('Erreur lors du chargement des événements');
    } finally {
      setLoading(false);
    }
  };

  const getEventStatus = (eventDate: string) => {
    const today = new Date();
    const event = new Date(eventDate);
    const diffDays = Math.ceil((event.getTime() - today.getTime()) / (1000 * 3600 * 24));
    
    if (diffDays <= 7) return { label: 'Bientôt', variant: 'destructive' as const };
    if (diffDays <= 30) return { label: 'Ce mois-ci', variant: 'default' as const };
    return { label: 'À venir', variant: 'secondary' as const };
  };

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <Button 
          variant="ghost" 
          onClick={() => navigate('/')}
          className="mb-6 hover-lift"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Retour
        </Button>

        <div className="mb-8 text-center">
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 bg-primary/10 rounded-full">
            <Music className="w-5 h-5" />
            <span className="font-semibold">Agenda Live</span>
          </div>
          <h1 className="text-5xl font-bold mb-3 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
            Événements à venir
          </h1>
          <p className="text-muted-foreground text-lg">
            Retrouvez PHILO DEEJAY en live et vibrez sur les meilleurs sons
          </p>
        </div>

        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Card key={i}>
                <CardHeader>
                  <Skeleton className="h-8 w-3/4 mb-2" />
                  <Skeleton className="h-4 w-full" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-4 w-1/2" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : events.length === 0 ? (
          <Card3D>
            <Card className="border-2">
              <CardContent className="py-16 text-center">
                <Music className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg text-muted-foreground mb-2">Aucun événement prévu pour le moment</p>
                <p className="text-sm text-muted-foreground">Revenez bientôt pour découvrir les prochaines dates !</p>
              </CardContent>
            </Card>
          </Card3D>
        ) : (
          <div className="space-y-6">
            {events.map((event, index) => {
              const status = getEventStatus(event.event_date);
              return (
                <Card3D key={event.id} intensity={10}>
                  <Card className="overflow-hidden border-2 hover-lift group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/20 to-transparent rounded-bl-full opacity-50 group-hover:opacity-100 transition-opacity" />
                    <CardHeader className="relative">
                      <div className="flex items-start justify-between mb-2">
                        <Badge variant={status.variant} className="mb-2">
                          {status.label}
                        </Badge>
                        <div className="text-4xl font-bold text-muted-foreground/20">
                          #{String(index + 1).padStart(2, '0')}
                        </div>
                      </div>
                      <CardTitle className="text-3xl group-hover:text-primary transition-colors">
                        {event.title}
                      </CardTitle>
                      {event.description && (
                        <CardDescription className="text-base mt-3 leading-relaxed">
                          {event.description}
                        </CardDescription>
                      )}
                    </CardHeader>
                    <CardContent className="relative">
                      <div className="flex flex-col sm:flex-row gap-4">
                        <div className="flex items-center gap-3 text-foreground">
                          <div className="p-2 bg-primary/10 rounded-lg">
                            <CalendarIcon className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground uppercase tracking-wide">Date</p>
                            <span className="font-semibold">
                              {new Date(event.event_date).toLocaleDateString('fr-FR', {
                                weekday: 'long',
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                              })}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 text-foreground">
                          <div className="p-2 bg-primary/10 rounded-lg">
                            <Clock className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground uppercase tracking-wide">Heure</p>
                            <span className="font-semibold">{event.event_time}</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Card3D>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Events;
