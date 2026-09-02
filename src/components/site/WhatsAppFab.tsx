import { MessageCircle } from "lucide-react";
import { company } from "@/data/site";

export function WhatsAppFab() {
  return (
    <a
      href={company.whatsapp}
      target="_blank"
      rel="noreferrer"
      aria-label="تواصل معنا عبر واتساب"
      className="fixed bottom-6 start-6 z-50 grid size-14 place-items-center rounded-full bg-gold text-primary-foreground shadow-[0_18px_40px_-16px_rgba(151,124,59,0.9)] transition-transform hover:scale-105 hover:bg-gold-deep"
    >
      <MessageCircle className="size-6" />
    </a>
  );
}
