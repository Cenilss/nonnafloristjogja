import { redirect } from "next/navigation";
import { isAuthenticated } from "@/lib/auth";
import { getSiteData } from "@/lib/content";
import AdminDashboard from "@/components/AdminDashboard";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const loggedIn = await isAuthenticated();
  if (!loggedIn) {
    redirect("/admin/login");
  }

  const siteData = await getSiteData();
  return <AdminDashboard initialData={siteData} />;
}
