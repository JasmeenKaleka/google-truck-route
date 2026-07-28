import FAQForm from "@/components/admin/faq/faq-form";

export const metadata = {
  title: "Create FAQ",
};

export default function NewFAQPage() {
  return (
    <main className="min-h-screen bg-slate-100 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">
            Create FAQ
          </h1>

          <p className="mt-2 text-slate-500">
            Add a new frequently asked question to your website.
          </p>
        </div>

        <FAQForm />

      </div>
    </main>
  );
}