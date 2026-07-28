import SettingsForm from "@/components/admin/settings/settings-form";
import { getSiteSettings } from "@/lib/settings/queries";

export default async function SettingsPage() {
  const settings = await getSiteSettings();

  return (
    <main className="min-h-screen bg-slate-100 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">
            Website Settings
          </h1>

          <p className="mt-2 text-slate-500">
            Manage your website branding, contact information and default SEO settings.
          </p>
        </div>

        <SettingsForm settings={settings} />
      </div>
    </main>
  );
}