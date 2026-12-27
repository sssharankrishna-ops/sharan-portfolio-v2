export const whatsappConfig = {
  // Country code + number without "+" or spaces
  number: "919788580060",
  message:
    "Hi Sharan! I visited your portfolio and would like to connect with you regarding a professional opportunity or collaboration.",
  tooltip: "Chat with me on WhatsApp",
} as const;

export function getWhatsAppUrl(): string {
  const digits = whatsappConfig.number.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(whatsappConfig.message)}`;
}

export const socialLinks = [
  {
    id: "github",
    label: "GitHub",
    handle: "sssharankrishna-ops",
    url: "https://github.com/sssharankrishna-ops",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "sharankrishnass",
    url: "https://linkedin.com/in/sharankrishnass",
  },
  {
    id: "email",
    label: "Email",
    handle: "sssharankrishna@gmail.com",
    url: "mailto:sssharankrishna@gmail.com",
  },
] as const;
