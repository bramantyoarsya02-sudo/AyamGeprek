import type { Metadata } from "next";
import { getInquiries, getMenuItems, getOrders, getReviews } from "@/lib/db";
import AdminDashboardClient from "@/components/pages/AdminDashboardClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Panel Dapur — Geprek-in Aja",
  description: "Panel manajemen pesanan, menu, komentar, dan katering Geprek-in Aja.",
};

export default async function AdminPage() {
  const [orders, menu, inquiries, reviews] = await Promise.all([
    getOrders(),
    getMenuItems(),
    getInquiries(),
    getReviews(),
  ]);
  return (
    <AdminDashboardClient
      initialOrders={orders}
      initialMenu={menu}
      initialInquiries={inquiries}
      initialReviews={reviews}
    />
  );
}
