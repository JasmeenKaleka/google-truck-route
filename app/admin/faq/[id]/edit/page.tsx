import { notFound } from "next/navigation";

import { getFAQ } from "@/lib/faq/queries";

import FAQForm from "@/components/admin/faq/faq-form";

interface EditFAQPageProps {
  params: Promise<{
    id: string;
  }>;
}

export const metadata = {
  title: "Edit FAQ",
};

export default async function EditFAQPage({
  params,
}: EditFAQPageProps) {
  const { id } = await params;

  let faq;

  try {
    faq = await getFAQ(id);
  } catch {
    notFound();
  }

  if (!faq) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-100 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">
            Edit FAQ
          </h1>

          <p className="mt-2 text-slate-500">
            Update this frequently asked question.
          </p>
        </div>

        <FAQForm faq={faq} />
      </div>
    </main>
  );
}