import { Link } from "wouter";
import { AlertCircle } from "lucide-react";
import { useSEO } from "@/hooks/use-seo";

export default function NotFound() {
  useSEO({ title: "404 - Stránka nenalezena | Écôle Family", description: "Tato stránka bohužel neexistuje." });

  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-background px-4">
      <div className="text-center max-w-md">
        <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6">
          <AlertCircle className="w-10 h-10 text-primary" />
        </div>
        <h1 className="text-4xl font-extrabold text-foreground mb-4">404</h1>
        <p className="text-xl font-medium text-foreground mb-4">Jejda, tudy cesta nevede.</p>
        <p className="text-muted-foreground mb-8">
          Stránka, kterou hledáte, pravděpodobně neexistuje nebo byla přesunuta.
        </p>
        <Link 
          href="/" 
          className="pill-button-primary"
        >
          Vrátit se na hlavní stránku
        </Link>
      </div>
    </div>
  );
}
