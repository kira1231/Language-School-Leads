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
      className="fixed bottom-6 right-4 md:bottom-8 md:right-8 z-50 flex items-center gap-2 bg-[#25D366] text-white px-4 py-3 md:px-5 md:py-3.5 rounded-full shadow-[0_8px_30px_rgba(37,211,102,0.4)] hover:scale-105 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(37,211,102,0.5)] transition-all duration-300 group"
      aria-label="Napsat na WhatsApp"
    >
      <MessageCircle className="w-6 h-6 fill-white" />
      <span className="font-semibold hidden sm:block pr-1 group-hover:pr-0 transition-all">WhatsApp</span>
    </a>
  );
}
