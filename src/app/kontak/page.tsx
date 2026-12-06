import type { Metadata } from "next";
import ContactPageClient from "@/components/pages/ContactPageClient";

export const metadata: Metadata = {
  title: "Kontak & Lokasi — Geprek-in Aja Pagelaran Ciomas",
  description:
    "Lokasi outlet Geprek-in Aja Pagelaran Ciomas Bogor, nomor WhatsApp pemesanan, jam operasional, dan formulir katering.",
};

export default function ContactPage() {
  return <ContactPageClient />;
}
