"use client";

import Link from "next/link";
import { Pencil } from "lucide-react";

import type { FAQ } from "@/types/faq";

import Badge from "@/components/admin/ui/badge";
import Button from "@/components/admin/ui/button";
import Table from "@/components/admin/ui/table";

import { formatDate } from "@/lib/helpers/format-date";

import DeleteFAQDialog from "./delete-faq-dialog";

interface FAQTableProps {
  faqs: FAQ[];
}

export default function FAQTable({
  faqs,
}: FAQTableProps) {
  return (
    <Table
      data={faqs}
      emptyMessage="No FAQs found."
      columns={[
        {
          key: "question",
          header: "Question",
          render: (faq) => (
            <div>
              <p className="font-medium text-slate-900">
                {faq.question}
              </p>

              <p className="line-clamp-2 text-xs text-slate-500">
                {faq.answer}
              </p>
            </div>
          ),
        },
        {
          key: "display_order",
          header: "Order",
        },
        {
          key: "is_active",
          header: "Status",
          render: (faq) => (
            <Badge
              variant={
                faq.is_active
                  ? "published"
                  : "draft"
              }
            >
              {faq.is_active
                ? "Active"
                : "Inactive"}
            </Badge>
          ),
        },
        {
          key: "created_at",
          header: "Created",
          render: (faq) =>
            formatDate(faq.created_at),
        },
        {
          key: "actions",
          header: "Actions",
          render: (faq) => (
            <div className="flex items-center gap-2">
              <Link
                href={`/admin/faq/${faq.id}/edit`}
              >
                <Button
                  variant="ghost"
                  size="sm"
                  aria-label="Edit FAQ"
                >
                  <Pencil size={16} />
                </Button>
              </Link>

              <DeleteFAQDialog
                id={faq.id}
                question={faq.question}
              />
            </div>
          ),
        },
      ]}
    />
  );
}