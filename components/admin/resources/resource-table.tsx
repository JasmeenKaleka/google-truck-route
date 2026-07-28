import Link from "next/link";
import { Pencil } from "lucide-react";

import Badge from "@/components/admin/ui/badge";
import Button from "@/components/admin/ui/button";
import Table from "@/components/admin/ui/table";
import { formatDate } from "@/lib/helpers/format-date";

import type { Resource } from "@/types/resource";
import DeleteResourceDialog from "./delete-resource-dialog";

interface ResourceTableProps {
  resources: Resource[];
}

export default function ResourceTable({
  resources,
}: ResourceTableProps) {
  return (
    <Table
      data={resources}
      emptyMessage="No resources found."
      columns={[
        {
          key: "title",
          header: "Title",
          render: (resource) => (
            <div>
              <p className="font-medium text-slate-900">
                {resource.title}
              </p>

              <p className="text-xs text-slate-500">
                /{resource.slug}
              </p>
            </div>
          ),
        },
        {
          key: "category",
          header: "Category",
          render: (resource) =>
            resource.category?.name ?? "Uncategorized",
        },
        {
          key: "status",
          header: "Status",
          render: (resource) => (
            <Badge
              variant={
                resource.status.toLowerCase() as
                  | "published"
                  | "draft"
                  | "archived"
              }
            >
              {resource.status}
            </Badge>
          ),
        },
        {
          key: "featured",
          header: "Featured",
          render: (resource) =>
            resource.featured ? "Yes" : "No",
        },
        {
          key: "created_at",
          header: "Created",
          render: (resource) =>
            formatDate(resource.created_at),
        },
        {
          key: "actions",
          header: "Actions",
          render: (resource) => (
            <div className="flex items-center gap-2">
              <Link
                href={`/admin/resources/${resource.id}/edit`}
              >
                <Button
                  variant="ghost"
                  size="sm"
                  aria-label="Edit Resource"
                >
                  <Pencil size={16} />
                </Button>
              </Link>

              <DeleteResourceDialog
                id={resource.id}
                title={resource.title}
              />
            </div>
          ),
        },
      ]}
    />
  );
}