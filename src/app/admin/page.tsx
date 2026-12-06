import type { Metadata } from "next";
import { readDb } from "@/lib/db";
import AdminDashboardClient from "@/components/pages/AdminDashboardClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Panel Dapur — Geprek-in Aja",
  description: "Panel manajemen pesanan, menu, dan katering Geprek-in Aja.",
};

export default async function AdminPage() {
  const db = await readDb();
  return (
    <AdminDashboardClient
      initialOrders={db.orders}
      initialMenu={db.menu}
      initialInquiries={db.inquiries}
    />
  );
}
