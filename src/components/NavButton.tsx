import { Button } from "@/components/ui/button";
import { LucideIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface NavButtonProps {
  to: string;
  icon: LucideIcon;
  label: string;
}

const NavButton = ({ to, icon: Icon, label }: NavButtonProps) => {
  const navigate = useNavigate();
  
  return (
    <Button 
      variant="ghost" 
      size="sm"
      onClick={() => navigate(to)}
      className="gap-2 hover-lift rounded-xl group relative overflow-hidden"
    >
      <Icon className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300 relative z-10" />
      <span className="hidden md:inline relative z-10">{label}</span>
      <div className="absolute inset-0 bg-primary/5 dark:bg-primary/10 scale-0 group-hover:scale-100 transition-transform duration-300 rounded-xl" />
    </Button>
  );
};

export default NavButton;
