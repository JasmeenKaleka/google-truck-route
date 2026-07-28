"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Save } from "lucide-react";

import Card from "@/components/admin/ui/card";
import Button from "@/components/admin/ui/button";
import FormField from "@/components/admin/ui/form-field";
import Input from "@/components/admin/ui/input";
import Textarea from "@/components/admin/ui/textarea";
import ImageUpload from "@/components/admin/ui/image-upload";

import {
  settingsSchema,
  type SettingsFormValues,
} from "@/features/settings/validation";

import { updateSiteSettingsAction } from "@/app/admin/settings/actions/settings";

import type { SiteSettings } from "@/types/settings";

interface SettingsFormProps {
  settings: SiteSettings;
}

export default function SettingsForm({
  settings,
}: SettingsFormProps) {
  const [toast, setToast] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const form = useForm<SettingsFormValues>({
    resolver: zodResolver(settingsSchema),
    defaultValues: settings,
  });

  async function onSubmit(values: SettingsFormValues) {
    try {
      await updateSiteSettingsAction(values);

      setToast({
        type: "success",
        message: "Website settings updated successfully.",
      });
    } catch {
      setToast({
        type: "error",
        message: "Failed to update website settings.",
      });
    }

    setTimeout(() => setToast(null), 4000);
  }

  return (
    <>
      {toast && (
        <div
          className={`fixed right-6 top-6 z-50 rounded-lg px-4 py-3 text-white shadow-lg ${
            toast.type === "success"
              ? "bg-emerald-600"
              : "bg-red-600"
          }`}
        >
          {toast.message}
        </div>
      )}

      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-8"
      >
        <div className="grid gap-8 xl:grid-cols-3">
          <div className="space-y-8 xl:col-span-2">
                        <Card className="p-8">
              <h2 className="mb-6 text-xl font-bold text-slate-900">
                General
              </h2>

              <div className="space-y-5">
                <FormField
                  label="Site Name"
                  required
                  error={form.formState.errors.site_name?.message}
                >
                  <Input
                    {...form.register("site_name")}
                    placeholder="Website name"
                  />
                </FormField>

                <FormField label="Logo">
                  <ImageUpload
                    value={form.watch("logo_url") ?? ""}
                    onChange={(url) =>
                      form.setValue("logo_url", url, {
                        shouldValidate: true,
                      })
                    }
                  />
                </FormField>

                <FormField label="Favicon">
                  <ImageUpload
                    value={form.watch("favicon_url") ?? ""}
                    onChange={(url) =>
                      form.setValue("favicon_url", url, {
                        shouldValidate: true,
                      })
                    }
                  />
                </FormField>
              </div>
            </Card>

            <Card className="p-8">
              <h2 className="mb-6 text-xl font-bold text-slate-900">
                Default SEO
              </h2>

              <div className="space-y-5">
                <FormField
                  label="Default Meta Title"
                  error={
                    form.formState.errors.default_meta_title?.message
                  }
                >
                  <Input
                    {...form.register("default_meta_title")}
                  />
                </FormField>

                <FormField
                  label="Default Meta Description"
                  error={
                    form.formState.errors
                      .default_meta_description?.message
                  }
                >
                  <Textarea
                    rows={4}
                    {...form.register(
                      "default_meta_description"
                    )}
                  />
                </FormField>
              </div>
            </Card>

            <Card className="p-8">
              <h2 className="mb-6 text-xl font-bold text-slate-900">
                Contact
              </h2>

              <div className="space-y-5">
                <FormField
                  label="Email"
                  error={
                    form.formState.errors.contact_email?.message
                  }
                >
                  <Input
                    type="email"
                    {...form.register("contact_email")}
                  />
                </FormField>

                <FormField
                  label="Phone"
                  error={
                    form.formState.errors.contact_phone?.message
                  }
                >
                  <Input
                    {...form.register("contact_phone")}
                  />
                </FormField>
              </div>
            </Card>
          </div>

          
          <div className="space-y-8">
            <Card className="p-8">
  <h2 className="mb-6 text-xl font-bold text-slate-900">
    Social Links
  </h2>

  <div className="space-y-5">
    <FormField label="Facebook">
      <Input
        {...form.register("social_links.facebook")}
        placeholder="https://facebook.com/..."
      />
    </FormField>

    <FormField label="Instagram">
      <Input
        {...form.register("social_links.instagram")}
        placeholder="https://instagram.com/..."
      />
    </FormField>

    <FormField label="LinkedIn">
      <Input
        {...form.register("social_links.linkedin")}
        placeholder="https://linkedin.com/company/..."
      />
    </FormField>

    <FormField label="YouTube">
      <Input
        {...form.register("social_links.youtube")}
        placeholder="https://youtube.com/..."
      />
    </FormField>

    <FormField label="X (Twitter)">
      <Input
        {...form.register("social_links.twitter")}
        placeholder="https://x.com/..."
      />
    </FormField>
  </div>
</Card>

<Card className="p-8">
  <h2 className="mb-6 text-xl font-bold text-slate-900">
    Save Changes
  </h2>

  <Button
    type="submit"
    loading={form.formState.isSubmitting}
    className="w-full"
    leftIcon={<Save size={18} />}
  >
    Save Settings
  </Button>
</Card>
</div>
</div>
</form>
</>
);
}