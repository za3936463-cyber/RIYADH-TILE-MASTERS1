export const BUSINESS_INFO = {
  brandName: "RIYADH TILE MASTERS",
  arabicBrandName: "معلم بلاط الرياض",
  urduBrandName: "ریاض ٹائل ماسٹرز",
  location: "Riyadh, Saudi Arabia",
  phone: "+966555923126",
  phoneDisplay: "+966 55 592 3126",
  telLink: "tel:+966555923126",
  whatsappNumber: "966555923126",
  whatsappBaseUrl: "https://wa.me/966555923126",
  domain: "https://riyadhtilemasters.com",
  coordinates: {
    lat: 24.7136,
    lng: 46.6753,
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `${BUSINESS_INFO.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export const NAV_ROUTES = [
  { key: "home", href: "/" },
  { key: "about", href: "/about" },
  { key: "services", href: "/services" },
  { key: "tileInstallation", href: "/tile-installation" },
  { key: "bathroomRenovation", href: "/bathroom-renovation" },
  { key: "projects", href: "/projects" },
  { key: "gallery", href: "/gallery" },
  { key: "contact", href: "/contact" },
] as const;
