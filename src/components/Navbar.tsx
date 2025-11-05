import { Link, useLocation } from "react-router-dom";
import { BookOpen, UtensilsCrossed } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  const location = useLocation();
  
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-semibold text-xl">
          <BookOpen className="h-6 w-6 text-primary" />
          <span>Campus Resources</span>
        </Link>
        
        <div className="flex items-center gap-4">
          <Link to="/library">
            <Button 
              variant={location.pathname === "/library" ? "default" : "ghost"}
              className="gap-2"
            >
              <BookOpen className="h-4 w-4" />
              Library
            </Button>
          </Link>
          <Link to="/mess">
            <Button 
              variant={location.pathname === "/mess" ? "secondary" : "ghost"}
              className="gap-2"
            >
              <UtensilsCrossed className="h-4 w-4" />
              Mess
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
