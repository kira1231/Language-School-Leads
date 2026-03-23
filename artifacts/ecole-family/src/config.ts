export const WHATSAPP_NUMBER = "380931822238";
export const CONTACT_EMAIL = "info@ecolefamily.cz";

export function getWhatsAppLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WA_MESSAGES = {
  general: "Dobrý den, mám zájem o zkušební lekci.",
  english: "Dobrý den, mám zájem o zkušební lekci z angličtiny.",
  french: "Dobrý den, mám zájem o zkušební lekci z francouzštiny.",
  spanish: "Dobrý den, mám zájem o zkušební lekci ze španělštiny.",
  german: "Dobrý den, mám zájem o zkušební lekci z němčiny.",
  italian: "Dobrý den, mám zájem o zkušební lekci z italštiny.",
};
