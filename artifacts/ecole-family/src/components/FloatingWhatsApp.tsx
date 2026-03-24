import { MessageCircle } from "lucide-react";
import { getWhatsAppLink } from "@/config";
import { useLocation } from "wouter";
import { WA_MESSAGES } from "@/config";

export default function FloatingWhatsApp() {
  const [location] = useLocation();
  
  let message = WA_MESSAGES.general;
  if (location.includes("anglictina")) message = WA_MESSAGES.english;
  if (location.includes("francouzstina")) message = WA_MESSAGES.french;
  if (location.includes("spanelstina")) message = WA_MESSAGES.spanish;
  if (location.includes("nemcina")) message = WA_MESSAGES.german;
  if (location.includes("italstina")) message = WA_MESSAGES.italian;

  const href = getWhatsAppLink(message);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-cta="floating-whatsapp"
      aria-label="Napsat na WhatsApp"
      className="fixed bottom-5 right-4 md:bottom-7 md:right-7 z-50 flex items-center gap-2 text-white px-4 py-2.5 rounded-full transition-all duration-300 hover:-translate-y-0.5 group"
      style={{
        background: "linear-gradient(135deg, hsl(278 60% 42%) 0%, hsl(278 60% 50%) 100%)",
        boxShadow: "0 4px 16px -2px rgba(107, 33, 168, 0.30)",
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLElement).style.boxShadow = "0 6px 20px -2px rgba(107, 33, 168, 0.40)";
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 16px -2px rgba(107, 33, 168, 0.30)";
      }}
    >
      <MessageCircle className="w-5 h-5 fill-white shrink-0" />
      <span className="text-sm font-semibold hidden sm:block">WhatsApp</span>
    </a>
  );
}
