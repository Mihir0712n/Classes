import { INSTITUTE } from "@/data/siteData";

export function buildWhatsAppUrl(message?: string): string {
  const text = encodeURIComponent(message || INSTITUTE.whatsappDefaultMessage);
  return `https://wa.me/${INSTITUTE.whatsappNumber}?text=${text}`;
}
