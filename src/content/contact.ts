import { company } from "./company";

export function whatsappLink(message?: string) {
  const text = encodeURIComponent(
    message || "Olá! Vim pelo site e quero conversar sobre um projeto.",
  );

  return `https://wa.me/${company.whatsapp}?text=${text}`;
}
