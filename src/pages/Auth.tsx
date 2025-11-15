import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { useAuth } from '@/contexts/AuthContext';
import { z } from 'zod';
import Card3D from '@/components/Card3D';
import { LogIn, UserPlus } from 'lucide-react';

const authSchema = z.object({
  name: z.string().trim().min(2, 'Le nom doit contenir au moins 2 caractères').max(100),
  password: z.string().min(6, 'Le mot de passe doit contenir au moins 6 caractères').max(255),
});

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      navigate('/');
    }
  }, [user, navigate]);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      authSchema.parse({ name, password });
    } catch (error) {
      if (error instanceof z.ZodError) {
        toast.error(error.errors[0].message);
        return;
      }
    }

    setLoading(true);

    try {
      if (isLogin) {
        // Login
        const email = `${name.toLowerCase().replace(/\s+/g, '')}@philodeejay.local`;
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) {
          if (error.message.includes('Invalid login credentials')) {
            toast.error('Nom ou mot de passe incorrect');
          } else {
            toast.error('Erreur de connexion');
          }
          return;
        }

        toast.success('Connexion réussie !');
        navigate('/');
      } else {
        // Signup
        const email = `${name.toLowerCase().replace(/\s+/g, '')}@philodeejay.local`;
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { name },
            emailRedirectTo: `${window.location.origin}/`,
          },
        });

        if (error) {
          if (error.message.includes('already registered')) {
            toast.error('Ce nom est déjà utilisé');
          } else {
            toast.error('Erreur lors de l\'inscription');
          }
          return;
        }

        toast.success('Inscription réussie ! Vous êtes maintenant connecté.');
        navigate('/');
      }
    } catch (error) {
      toast.error('Une erreur est survenue');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-10 w-96 h-96 bg-primary/5 dark:bg-primary/10 rounded-full blur-3xl animate-pulse-slow float-3d" />
        <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-primary/3 dark:bg-primary/8 rounded-full blur-3xl animate-pulse-slow float-3d" style={{ animationDelay: '1.5s' }} />
      </div>

      <Card3D intensity={12}>
        <Card className="w-full max-w-md shadow-depth border-2 relative z-10 glass-effect">
          <CardHeader className="text-center" style={{ transform: 'translateZ(30px)' }}>
            <CardTitle className="text-3xl font-bold shine-effect">PHILO DEEJAY</CardTitle>
            <CardDescription className="text-lg">
              {isLogin ? 'Connectez-vous à votre compte' : 'Créez votre compte'}
            </CardDescription>
          </CardHeader>
          <CardContent style={{ transform: 'translateZ(20px)' }}>
            <form onSubmit={handleAuth} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-base">Nom ou Nom d'entreprise</Label>
                <Input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder="Votre nom"
                  maxLength={100}
                  className="h-12 text-base shadow-depth-hover border-2"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password" className="text-base">Mot de passe</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  maxLength={255}
                  className="h-12 text-base shadow-depth-hover border-2"
                />
              </div>
              <Button
                type="submit"
                className="w-full h-14 text-lg font-semibold btn-3d shadow-depth gap-3"
                disabled={loading}
              >
                {loading ? (
                  'Chargement...'
                ) : isLogin ? (
                  <>
                    <LogIn className="w-6 h-6" />
                    Se connecter
                  </>
                ) : (
                  <>
                    <UserPlus className="w-6 h-6" />
                    S'inscrire
                  </>
                )}
              </Button>
            </form>
            <div className="mt-6 text-center">
              <button
                type="button"
                onClick={() => setIsLogin(!isLogin)}
                className="text-primary hover:underline font-medium transition-all hover:scale-105"
              >
                {isLogin ? 'Pas encore de compte ? S\'inscrire' : 'Déjà un compte ? Se connecter'}
              </button>
            </div>
          </CardContent>
        </Card>
      </Card3D>
    </div>
  );
};

export default Auth;
