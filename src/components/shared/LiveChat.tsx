"use client";

import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const WHATSAPP_NUMBER = "6281234567890";
const DEFAULT_MESSAGE = "Halo, saya tertarik dengan layanan P2P Lending.";

export function LiveChat() {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(DEFAULT_MESSAGE)}`;

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <Button
        size="icon"
        className="h-14 w-14 rounded-full shadow-lg"
        asChild
        aria-label="Chat via WhatsApp"
      >
        <a href={url} target="_blank" rel="noopener noreferrer">
          <MessageCircle className="h-7 w-7" />
        </a>
      </Button>
    </div>
  );
}
