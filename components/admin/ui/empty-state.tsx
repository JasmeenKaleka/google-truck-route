import { ReactNode } from "react";
import { Inbox } from "lucide-react";

import Button from "@/components/admin/ui/button";

interface EmptyStateProps {
  title: string;
  description?: string;

  icon?: ReactNode;

  actionLabel?: string;

  onAction?: () => void;
}

export default function EmptyState({
  title,
  description,
  icon,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white px-8 py-16 text-center">

      <div className="mb-6 rounded-full bg-orange-100 p-5 text-orange-600">

        {icon ?? <Inbox size={34} />}

      </div>

      <h3 className="text-xl font-semibold text-slate-900">

        {title}

      </h3>

      {description && (
        <p className="mt-2 max-w-md text-slate-500">
          {description}
        </p>
      )}

      {actionLabel && onAction && (
        <Button
          className="mt-8"
          onClick={onAction}
        >
          {actionLabel}
        </Button>
      )}
    </div>
  );
}