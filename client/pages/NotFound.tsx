import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "Erreur 404: L'utilisateur a tenté d'accéder à une route inexistante:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        <h1 className="text-7xl font-bold mb-4 text-primary">404</h1>
        <p className="text-2xl font-semibold text-foreground mb-2">Page non trouvée</p>
        <p className="text-lg text-muted-foreground mb-8 max-w-md">
          La page que vous recherchez n'existe pas ou a été supprimée.
        </p>
        <Link to="/">
          <Button size="lg" className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground">
            <Home className="w-5 h-5" />
            Retour à l'Accueil
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
