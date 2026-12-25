export const contact = {
  phone: "+91 90975 24674",
  whatsapp: "919097524674",
  alternatePhone: "+91 90641 80537",
  email: "anandrajput8051@gmail.com",
  locality: "Patna",
  region: "Bihar",
  postalCode: "800020",
  street: "PC Colony, Kankarbagh",
  country: "IN",
} as const;

export const whatsappChat = `https://wa.me/${contact.whatsapp}`;

export function buildWhatsAppLink(fields: {
  name: string;
  phone: string;
  session: string;
  message: string;
}) {
  const message = [
    "Hello Mr. Anand, I’d like to enquire about speech therapy.",
    "",
    `Name: ${fields.name.trim()}`,
    `Phone: ${fields.phone.trim()}`,
    `Interested in: ${fields.session.trim()}`,
    ...(fields.message.trim() ? ["", `Message: ${fields.message.trim()}`] : []),
  ].join("\n");

  return `${whatsappChat}?text=${encodeURIComponent(message)}`;
}
