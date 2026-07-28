"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";

import Button from "@/components/admin/ui/button";
import SearchInput from "@/components/admin/ui/search-input";

interface ListControlsProps {
  search: string;
  page: number;
  totalPages: number;
  placeholder?: string;
}

export default function ListControls({
  search,
  page,
  totalPages,
  placeholder = "Search...",
}: ListControlsProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  function updateParams(next: Record<string, string | null>) {
    const params = new URLSearchParams(searchParams.toString());

    Object.entries(next).forEach(([key, value]) => {
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
    });

    router.push(`?${params.toString()}`);
  }

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="w-full sm:max-w-md">
        <SearchInput
          value={search}
          placeholder={placeholder}
          onChange={(event) =>
            updateParams({
              q: event.target.value,
              page: null,
            })
          }
          onClear={() =>
            updateParams({
              q: null,
              page: null,
            })
          }
        />
      </div>

      <div className="flex items-center gap-3">
        <p className="text-sm text-slate-500">
          Page {page} of {Math.max(totalPages, 1)}
        </p>

        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            disabled={page <= 1}
            leftIcon={<ChevronLeft size={16} />}
            onClick={() =>
              updateParams({
                page: String(page - 1),
              })
            }
          >
            Previous
          </Button>

          <Button
            variant="outline"
            size="sm"
            disabled={page >= totalPages}
            rightIcon={<ChevronRight size={16} />}
            onClick={() =>
              updateParams({
                page: String(page + 1),
              })
            }
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
