import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Leaf } from "lucide-react";

export const Header = () => {
  return (
    <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-semibold text-xl">
          <Leaf className="h-6 w-6 text-primary" />
          <span>FoodShare</span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-6">
          <Link to="/#how-it-works" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            How it works
          </Link>
          <Link to="/#donors" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            For Donors
          </Link>
          <Link to="/#recipients" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            For Recipients
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Button variant="ghost" asChild>
            <Link to="/login">Log in</Link>
          </Button>
          <Button asChild>
            <Link to="/signup">Sign up</Link>
          </Button>
        </div>
      </div>
    </header>
  );
};
