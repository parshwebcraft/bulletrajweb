import { MessageCircleMore } from "lucide-react";

import { showroom } from "@/lib/constants";

export function WhatsAppFloat() {
  return (
    <a
      href={`https://wa.me/${showroom.whatsappNumber}?text=Hi%20Bullet%20Raja%20Udaipur,%20I%20want%20to%20know%20more%20about%20Royal%20Enfield%20bikes.`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl transition hover:scale-105"
    >
      <MessageCircleMore className="h-7 w-7" />
    </a>
  );
}
