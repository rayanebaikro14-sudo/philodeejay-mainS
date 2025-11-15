import { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Slider } from '@/components/ui/slider';
import { ArrowLeft, Play, Pause, Music, Volume2, Square } from 'lucide-react';
import { toast } from 'sonner';
import Card3D from '@/components/Card3D';

interface Mix {
  id: string;
  title: string;
  description: string | null;
  file_url: string;
  created_at: string;
}

const Mixes = () => {
  const navigate = useNavigate();
  const [mixes, setMixes] = useState<Mix[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentlyPlaying, setCurrentlyPlaying] = useState<string | null>(null);
  const [audioElement, setAudioElement] = useState<HTMLAudioElement | null>(null);
  const [progress, setProgress] = useState<{ [key: string]: number }>({});
  const [duration, setDuration] = useState<{ [key: string]: number }>({});

  useEffect(() => {
    fetchMixes();
  }, []);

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

  const handlePlayPause = (mixId: string, fileUrl: string) => {
    if (currentlyPlaying === mixId) {
      // Pause
      if (audioElement) {
        audioElement.pause();
      }
      setCurrentlyPlaying(null);
    } else {
      // Play
      if (audioElement) {
        audioElement.pause();
      }
      const audio = new Audio(fileUrl);
      audio.play();
      setAudioElement(audio);
      setCurrentlyPlaying(mixId);

      // Update progress
      audio.ontimeupdate = () => {
        setProgress(prev => ({
          ...prev,
          [mixId]: (audio.currentTime / audio.duration) * 100
        }));
      };

      audio.onloadedmetadata = () => {
        setDuration(prev => ({
          ...prev,
          [mixId]: audio.duration
        }));
      };

      audio.onended = () => {
        setCurrentlyPlaying(null);
        setProgress(prev => ({ ...prev, [mixId]: 0 }));
      };
    }
  };

  const handleStop = (mixId: string) => {
    if (audioElement) {
      audioElement.pause();
      audioElement.currentTime = 0;
    }
    setCurrentlyPlaying(null);
    setProgress(prev => ({ ...prev, [mixId]: 0 }));
  };

  const handleSeek = (mixId: string, value: number[]) => {
    if (audioElement && currentlyPlaying === mixId && duration[mixId]) {
      const newTime = (value[0] / 100) * duration[mixId];
      audioElement.currentTime = newTime;
      setProgress(prev => ({ ...prev, [mixId]: value[0] }));
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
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
            <Volume2 className="w-5 h-5" />
            <span className="font-semibold">Discothèque</span>
          </div>
          <h1 className="text-5xl font-bold mb-3 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
            Mix & Playlists
          </h1>
          <p className="text-muted-foreground text-lg">
            Explorez l'univers sonore de PHILO DEEJAY
          </p>
        </div>

        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Card key={i}>
                <CardHeader>
                  <Skeleton className="h-6 w-2/3 mb-2" />
                  <Skeleton className="h-4 w-full" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-12 w-12 rounded-full" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : mixes.length === 0 ? (
          <Card3D>
            <Card className="border-2">
              <CardContent className="py-16 text-center">
                <Music className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg text-muted-foreground mb-2">Aucun mix disponible pour le moment</p>
                <p className="text-sm text-muted-foreground">De nouveaux sons arrivent bientôt !</p>
              </CardContent>
            </Card>
          </Card3D>
        ) : (
          <div className="space-y-6">
            {mixes.map((mix, index) => (
              <Card3D key={mix.id} intensity={8}>
                <Card className="overflow-hidden border-2 hover-lift group">
                  <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-primary via-primary/50 to-transparent" />
                  <CardHeader className="pb-3">
                    <div className="flex items-start gap-4">
                      <div className="flex gap-2 shrink-0">
                        <Button
                          size="lg"
                          variant={currentlyPlaying === mix.id ? "default" : "outline"}
                          onClick={() => handlePlayPause(mix.id, mix.file_url)}
                          className="w-14 h-14 rounded-full transition-all hover:scale-110"
                        >
                          {currentlyPlaying === mix.id ? (
                            <Pause className="w-5 h-5" />
                          ) : (
                            <Play className="w-5 h-5 ml-0.5" />
                          )}
                        </Button>
                        {currentlyPlaying === mix.id && (
                          <Button
                            size="lg"
                            variant="outline"
                            onClick={() => handleStop(mix.id)}
                            className="w-14 h-14 rounded-full transition-all hover:scale-110 hover:bg-destructive hover:text-destructive-foreground"
                          >
                            <Square className="w-5 h-5" />
                          </Button>
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xs font-mono text-muted-foreground">#{String(index + 1).padStart(2, '0')}</span>
                          <CardTitle className="text-2xl group-hover:text-primary transition-colors">
                            {mix.title}
                          </CardTitle>
                        </div>
                        {mix.description && (
                          <CardDescription className="text-base mt-2 leading-relaxed">
                            {mix.description}
                          </CardDescription>
                        )}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {currentlyPlaying === mix.id && duration[mix.id] && (
                      <div className="space-y-3 p-4 bg-muted/50 rounded-lg">
                        <div className="flex justify-between text-xs font-medium text-foreground">
                          <span>{formatTime((progress[mix.id] || 0) * (duration[mix.id] || 0) / 100)}</span>
                          <span>{duration[mix.id] ? formatTime(duration[mix.id]) : '--:--'}</span>
                        </div>
                        <Slider
                          value={[progress[mix.id] || 0]}
                          onValueChange={(value) => handleSeek(mix.id, value)}
                          max={100}
                          step={0.1}
                          className="cursor-pointer"
                        />
                        <p className="text-xs text-muted-foreground text-center">
                          Glissez pour naviguer dans le mix
                        </p>
                      </div>
                    )}
                    <p className="text-xs text-muted-foreground flex items-center gap-2">
                      <Music className="w-3 h-3" />
                      Ajouté le {new Date(mix.created_at).toLocaleDateString('fr-FR', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric'
                      })}
                    </p>
                  </CardContent>
                </Card>
              </Card3D>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Mixes;
