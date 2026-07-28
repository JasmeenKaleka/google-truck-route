import Link from "next/link";
import { Pencil } from "lucide-react";

import Badge from "@/components/admin/ui/badge";
import Button from "@/components/admin/ui/button";
import Table from "@/components/admin/ui/table";
import { formatDate } from "@/lib/helpers/format-date";
import type { Video } from "@/types/video";
import DeleteVideoDialog from "./delete-video-dialog";

interface VideoTableProps {
  videos: Video[];
}

export default function VideoTable({
  videos,
}: VideoTableProps) {
  return (
    <Table
      data={videos}
      emptyMessage="No videos found."
      columns={[
        {
          key: "title",
          header: "Title",
          render: (video) => (
            <div>
              <p className="font-medium text-slate-900">
                {video.title}
              </p>
              <p className="text-xs text-slate-500">
                /{video.slug}
              </p>
            </div>
          ),
        },
        {
          key: "category",
          header: "Category",
          render: (video) => video.category?.name ?? "Uncategorized",
        },
        {
          key: "status",
          header: "Status",
          render: (video) => (
            <Badge
              variant={
                video.status.toLowerCase() as
                  | "published"
                  | "draft"
                  | "archived"
              }
            >
              {video.status}
            </Badge>
          ),
        },
        {
          key: "featured",
          header: "Featured",
          render: (video) => (video.featured ? "Yes" : "No"),
        },
        {
          key: "created_at",
          header: "Created",
          render: (video) => formatDate(video.created_at),
        },
        {
          key: "actions",
          header: "Actions",
          render: (video) => (
            <div className="flex items-center gap-2">
              <Link href={`/admin/videos/${video.id}/edit`}>
                <Button
                  variant="ghost"
                  size="sm"
                  aria-label="Edit Video"
                >
                  <Pencil size={16} />
                </Button>
              </Link>

              <DeleteVideoDialog
                id={video.id}
                title={video.title}
              />
            </div>
          ),
        },
      ]}
    />
  );
}
