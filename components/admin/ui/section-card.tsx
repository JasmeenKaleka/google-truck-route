import { ReactNode } from "react";

interface SectionCardProps {
  title?: string;
  children: ReactNode;
}

export default function SectionCard({
  title,
  children,
}: SectionCardProps) {
  return (
    <section className="rounded-3xl bg-white p-8 shadow-sm">

      {title && (
        <h2 className="mb-6 text-xl font-bold">
          {title}
        </h2>
      )}

      {children}

    </section>
  );
}