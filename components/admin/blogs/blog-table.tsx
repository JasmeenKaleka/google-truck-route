"use client";

import Link from "next/link";
import { Pencil, Trash2 } from "lucide-react";

import Badge from "@/components/admin/ui/badge";
import Button from "@/components/admin/ui/button";
import Table from "@/components/admin/ui/table";

const blogs = [
  {
    id: "1",
    title: "Welcome to Google Truck Route",
    category: "General",
    status: "Published" as const,
    author: "Admin",
    created: "27 Jul 2026",
  },
];

export default function BlogTable() {
  return (
    <Table
      data={blogs}
      columns={[
        {
          key: "title",
          header: "Title",
        },
        {
          key: "category",
          header: "Category",
        },
        {
          key: "status",
          header: "Status",
          render: (blog) => (
            <Badge variant={blog.status.toLowerCase() as "published" | "draft" | "archived"}>
              {blog.status}
            </Badge>
          ),
        },
        {
          key: "author",
          header: "Author",
        },
        {
          key: "created",
          header: "Created",
        },
        {
          key: "actions",
          header: "Actions",
          render: (blog) => (
            <div className="flex items-center gap-2">
              <Link href={`/admin/blogs/${blog.id}/edit`}>
                <Button
                  variant="ghost"
                  size="sm"
                  aria-label="Edit Blog"
                >
                  <Pencil size={16} />
                </Button>
              </Link>

              <Button
                variant="danger"
                size="sm"
                aria-label="Delete Blog"
              >
                <Trash2 size={16} />
              </Button>
            </div>
          ),
        },
      ]}
    />
  );
}