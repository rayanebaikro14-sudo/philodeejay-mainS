import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import TurntableScene from "@/components/TurntableScene";
import { Music, Calendar, Phone, Sparkles } from "lucide-react";
import NavButton from "@/components/NavButton";
import ThemeToggle from "@/components/ThemeToggle";
import { useAuth } from "@/contexts/AuthContext";
import Card3D from "@/components/Card3D";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import philoPerformance from "@/assets/philo-performance.jpg";
import philoDj from "@/assets/philo-dj.jpg";
import philoPortrait from "@/assets/philo-portrait.jpg";

const Index = () => {
  const navigate = useNavigate();
  const { user, isAdmin } = useAuth();
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden">
      {/* Animated background elements with parallax */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div 
          className="absolute top-20 left-10 w-96 h-96 bg-primary/5 dark:bg-primary/10 rounded-full blur-3xl animate-pulse-slow float-3d"
          style={{ transform: `translateY(${scrollY * 0.1}px) translateZ(${scrollY * 0.05}px)` }}
        />
        <div 
          className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-primary/3 dark:bg-primary/8 rounded-full blur-3xl animate-pulse-slow float-3d" 
          style={{ 
            animationDelay: '1.5s',
            transform: `translateY(${scrollY * -0.08}px) translateZ(${scrollY * 0.03}px)` 
          }} 
        />
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/2 dark:bg-primary/5 rounded-full blur-3xl animate-float"
          style={{ transform: `translate(-50%, -50%) translateY(${scrollY * 0.15}px) translateZ(${scrollY * 0.08}px)` }}
        />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-effect shadow-depth backdrop-blur-xl">
        <div className="container mx-auto px-4 py-5">
          <div className="flex justify-between items-center">
            <h1 
              className="text-2xl md:text-3xl font-bold tracking-tighter shine-effect"
              style={{ 
                transform: `perspective(500px) translateZ(${Math.min(scrollY * 0.5, 50)}px)`,
                transition: 'transform 0.3s ease-out'
              }}
            >
              PHILO DEEJAY
              <span className="ml-2 inline-block animate-float text-2xl">🎧</span>
            </h1>
            <div className="flex gap-2 md:gap-3 items-center">
              <ThemeToggle />
              <div className="hidden sm:block w-px h-6 bg-border" />
              <NavButton to="/mixes" icon={Music} label="Mix" />
              <NavButton to="/events" icon={Calendar} label="Événements" />
              {isAdmin && (
                <NavButton to="/admin" icon={Sparkles} label="Admin" />
              )}
              {!user ? (
                <Button 
                  onClick={() => navigate('/auth')}
                  className="gap-2 px-6 py-2 rounded-xl btn-3d shadow-depth bg-primary text-primary-foreground hover:bg-primary/90 font-semibold"
                >
                  <Phone className="w-4 h-4" />
                  <span className="hidden sm:inline">Connexion</span>
                </Button>
              ) : (
                <Button
                  onClick={async () => {
                    await supabase.auth.signOut();
                    navigate('/');
                  }}
                  variant="outline"
                  className="gap-2 px-6 py-2 rounded-xl btn-3d shadow-depth font-semibold"
                >
                  <Phone className="w-4 h-4" />
                  <span className="hidden sm:inline">Déconnexion</span>
                </Button>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section with 3D */}
      <section className="pt-20 relative" style={{ transformStyle: 'preserve-3d' }}>
        <div 
          className="parallax-layer"
          style={{ transform: `translateY(${scrollY * 0.3}px) translateZ(${scrollY * 0.1}px)` }}
        >
          <TurntableScene />
        </div>
        
        {/* Floating title over 3D scene */}
        <div 
          className="absolute inset-0 flex items-center justify-center pointer-events-none px-4"
          style={{ 
            transform: `translateY(${scrollY * 0.5}px) translateZ(${scrollY * 0.2}px)`,
            transformStyle: 'preserve-3d'
          }}
        >
          <div className="text-center animate-fade-in-up">
            <h2 
              className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 bg-gradient-to-b from-foreground via-foreground/90 to-foreground/60 bg-clip-text text-transparent tracking-tighter leading-none"
              style={{ 
                transform: 'translateZ(40px)',
                textShadow: '0 10px 30px hsl(var(--foreground) / 0.3)'
              }}
            >
              PHILO DEEJAY
            </h2>
            <p 
              className="text-xl md:text-2xl text-muted-foreground font-light tracking-wide backdrop-blur-sm px-6 py-2 rounded-full bg-background/20"
              style={{ transform: 'translateZ(20px)' }}
            >
              DJ & Mixmaster Professionnel
            </p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="container mx-auto px-4 py-20 md:py-32 relative z-10">
        <div className="max-w-5xl mx-auto text-center space-y-12 animate-fade-in">
          <div className="space-y-6">
            <h2 className="text-4xl md:text-6xl font-black mb-8 relative inline-block tracking-tight">
              Votre DJ Professionnel
              <div className="absolute -bottom-3 left-0 right-0 h-1.5 bg-gradient-to-r from-transparent via-primary to-transparent rounded-full" />
            </h2>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed font-light max-w-3xl mx-auto">
              Avec plus de 10 ans d'expérience, PHILO DEEJAY transforme chaque événement en une expérience musicale inoubliable.
              Des mariages aux événements corporatifs, je crée l'ambiance parfaite pour votre occasion spéciale.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 pt-8" style={{ perspective: '1000px' }}>
            {[
              { icon: Music, title: "Mix Exclusifs", desc: "Des sets uniques créés spécialement pour vous" },
              { icon: Calendar, title: "Événements", desc: "Disponible pour tous types d'événements" },
              { icon: Phone, title: "Contact Direct", desc: "Réponse rapide à vos demandes" }
            ].map((item, i) => (
              <Card3D key={i} intensity={10}>
                <div 
                  className="group p-8 rounded-2xl bg-card border-2 border-border hover:border-primary/50 shadow-depth-hover animate-scale-in glass-effect h-full"
                  style={{ 
                    animationDelay: `${i * 0.15}s`,
                    transformStyle: 'preserve-3d'
                  }}
                >
                  <div 
                    className="w-16 h-16 mb-6 mx-auto rounded-2xl bg-primary/5 dark:bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                    style={{ transform: 'translateZ(20px)' }}
                  >
                    <item.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3" style={{ transform: 'translateZ(15px)' }}>
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-lg leading-relaxed" style={{ transform: 'translateZ(10px)' }}>
                    {item.desc}
                  </p>
                </div>
              </Card3D>
            ))}
          </div>

          <div 
            className="flex flex-col sm:flex-row gap-6 justify-center pt-12 animate-fade-in" 
            style={{ 
              animationDelay: '0.5s',
              perspective: '1000px'
            }}
          >
            <Button 
              size="lg"
              onClick={() => navigate('/mixes')}
              className="gap-3 text-lg px-10 py-7 rounded-xl btn-3d group shadow-depth bg-primary text-primary-foreground hover:bg-primary/90 font-bold"
            >
              <Music className="w-6 h-6 group-hover:rotate-12 transition-transform" />
              Écouter mes Mix
            </Button>
            <Button 
              size="lg"
              variant="outline"
              onClick={() => navigate('/order')}
              className="gap-3 text-lg px-10 py-7 rounded-xl btn-3d group border-2 shadow-depth bg-background/95 backdrop-blur-sm hover:bg-accent font-bold"
            >
              <Phone className="w-6 h-6 group-hover:rotate-12 transition-transform" />
              Passer commande
            </Button>
          </div>
        </div>
      </section>

      {/* Collaborations Section */}
      <section className="container mx-auto px-4 py-20 md:py-32 relative z-10">
        <div className="max-w-6xl mx-auto space-y-12 animate-fade-in">
          <div className="text-center space-y-6 mb-16">
            <h2 className="text-4xl md:text-6xl font-black relative inline-block tracking-tight">
              Collaborations & Expérience
              <div className="absolute -bottom-3 left-0 right-0 h-1.5 bg-gradient-to-r from-transparent via-primary to-transparent rounded-full" />
            </h2>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed font-light max-w-3xl mx-auto">
              Philo Deejay est connu pour ses collaborations avec des grands de la scène ivoirienne, 
              le Festival de Grillades et autres événements prestigieux.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card3D intensity={12}>
              <div className="group relative overflow-hidden rounded-2xl shadow-depth-hover aspect-[4/5] bg-card border-2 border-border hover:border-primary/50 transition-all duration-300">
                <img 
                  src={philoPerformance} 
                  alt="Philo Deejay en performance live" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-center">
                  <h3 className="text-2xl font-bold text-foreground mb-2">Performance Live</h3>
                  <p className="text-muted-foreground text-sm">Événements & Festivals</p>
                </div>
              </div>
            </Card3D>

            <Card3D intensity={12}>
              <div className="group relative overflow-hidden rounded-2xl shadow-depth-hover aspect-[4/5] bg-card border-2 border-border hover:border-primary/50 transition-all duration-300">
                <img 
                  src={philoDj} 
                  alt="Équipement professionnel Pioneer DJ" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-center">
                  <h3 className="text-2xl font-bold text-foreground mb-2">Équipement Pro</h3>
                  <p className="text-muted-foreground text-sm">Matériel de haute qualité</p>
                </div>
              </div>
            </Card3D>

            <Card3D intensity={12}>
              <div className="group relative overflow-hidden rounded-2xl shadow-depth-hover aspect-[4/5] bg-card border-2 border-border hover:border-primary/50 transition-all duration-300">
                <img 
                  src={philoPortrait} 
                  alt="Portrait de Philo Deejay" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-center">
                  <h3 className="text-2xl font-bold text-foreground mb-2">Philo Deejay</h3>
                  <p className="text-muted-foreground text-sm">DJ Professionnel</p>
                </div>
              </div>
            </Card3D>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="container mx-auto px-4 py-20 md:py-32 relative z-10">
        <div className="max-w-3xl mx-auto text-center space-y-12">
          <h2 className="text-4xl md:text-6xl font-black mb-12 tracking-tight">
            Contactez-moi
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6" style={{ perspective: '1000px' }}>
            <Card3D intensity={8}>
              <div className="p-8 rounded-2xl glass-effect border-2 border-border shadow-depth-hover group h-full">
                <div 
                  className="w-14 h-14 mb-4 mx-auto rounded-xl bg-primary/5 dark:bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform"
                  style={{ transform: 'translateZ(20px)' }}
                >
                  <Phone className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-4" style={{ transform: 'translateZ(15px)' }}>
                  Email
                </h3>
                <a 
                  href="mailto:Philointer80@gmail.com"
                  className="text-xl text-primary hover:underline inline-block transition-transform hover:scale-105 break-all"
                  style={{ transform: 'translateZ(10px)' }}
                >
                  Philointer80@gmail.com
                </a>
              </div>
            </Card3D>

            <Card3D intensity={8}>
              <div className="p-8 rounded-2xl glass-effect border-2 border-border shadow-depth-hover group h-full">
                <div 
                  className="w-14 h-14 mb-4 mx-auto rounded-xl bg-primary/5 dark:bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform"
                  style={{ transform: 'translateZ(20px)' }}
                >
                  <Phone className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-4" style={{ transform: 'translateZ(15px)' }}>
                  WhatsApp
                </h3>
                <a 
                  href="https://wa.me/2250707602058"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xl text-primary hover:underline font-semibold inline-block transition-transform hover:scale-105"
                  style={{ transform: 'translateZ(10px)' }}
                >
                  +225 07 07 60 20 58
                </a>
              </div>
            </Card3D>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t-2 border-border glass-effect mt-20">
        <div className="container mx-auto px-4 py-12">
          <div className="text-center space-y-6">
            <h3 className="text-2xl font-bold tracking-tight">PHILO DEEJAY</h3>
            <p className="text-muted-foreground text-lg max-w-md mx-auto">
              Votre DJ professionnel pour tous vos événements
            </p>
            <div className="pt-6 border-t border-border/50">
              <p className="text-sm text-muted-foreground">
                © 2024 PHILO DEEJAY. Tous droits réservés.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
