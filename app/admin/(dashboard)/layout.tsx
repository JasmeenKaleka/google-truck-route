import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AdminShell from "@/components/admin/admin-shell";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();

  // Authentication
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  // Load administrator profile
  const { data: profile, error } = await supabase
    .from("profiles")
    .select("role_id, is_active")
    .eq("id", user.id)
    .single();

  if (error || !profile || !profile.is_active) {
    await supabase.auth.signOut();
    redirect("/admin/login");
  }

  // Load role
  const { data: role } = await supabase
    .from("roles")
    .select("name")
    .eq("id", profile.role_id)
    .single();

  const isAdmin =
    role?.name === "Super Admin" ||
    role?.name === "Admin";

  if (!isAdmin) {
    await supabase.auth.signOut();
    redirect("/admin/login");
  }

  return (
    <AdminShell>
      {children}
    </AdminShell>
  );
}