export default function PreviewEmpty() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100">

      <div className="rounded-xl bg-white p-12 text-center shadow">

        <h1 className="text-3xl font-bold">
          No Preview Available
        </h1>

        <p className="mt-3 text-slate-500">
          Go back to the editor and click Preview.
        </p>

      </div>

    </main>
  );
}