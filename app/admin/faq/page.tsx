import Link from "next/link";
import { CircleHelp, Plus } from "lucide-react";

import { getFAQs } from "@/lib/faq/queries";

import FAQTable from "@/components/admin/faq/faq-table";

import ListControls from "@/components/admin/ui/list-controls";

interface FAQPageProps {
  searchParams: Promise<{
    q?: string;
    page?: string;
  }>;
}

export default async function FAQPage({
  searchParams,
}: FAQPageProps) {
  const params = await searchParams;

  const search = params.q ?? "";
  const page = Math.max(Number(params.page ?? "1"), 1);

  const { faqs, total, pageSize } =
    await getFAQs({
      search,
      page,
    });

  const totalPages = Math.ceil(total / pageSize);

  return (
    <main className="min-h-screen bg-slate-100 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-8">

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              FAQs
            </h1>

            <p className="mt-1 text-slate-500">
              Create, edit and manage frequently asked questions.
            </p>
          </div>

          <Link
            href="/admin/faq/new"
            className="inline-flex items-center gap-2 rounded-xl bg-orange-600 px-5 py-3 font-semibold text-white transition hover:bg-orange-700"
          >
            <Plus size={18} />
            New FAQ
          </Link>
        </div>

        <ListControls
          search={search}
          page={page}
          totalPages={totalPages}
          placeholder="Search FAQs..."
        />

        {faqs.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center shadow-sm">

            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100 text-orange-600">
              <CircleHelp size={26} />
            </div>

            <h2 className="text-xl font-semibold text-slate-900">
              {search
                ? "No Results Found"
                : "No FAQs"}
            </h2>

            <p className="mt-2 text-slate-500">
              {search
                ? `No FAQs match "${search}".`
                : "Create your first FAQ to populate this section."}
            </p>
          </div>
        ) : (
          <FAQTable faqs={faqs} />
        )}

      </div>
    </main>
  );
}