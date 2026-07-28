"use client";

import { useState } from "react";
import { Filter } from "lucide-react";

import Button from "@/components/admin/ui/button";
import Card from "@/components/admin/ui/card";
import SearchInput from "@/components/admin/ui/search-input";
import Select from "@/components/admin/ui/select";

interface BlogToolbarProps {
  defaultSearch?: string;
  defaultStatus?: "all" | "published" | "draft" | "archived";
  onSearchChange?: (value: string) => void;
  onStatusChange?: (value: string) => void;
  onFilterClick?: () => void;
}

export default function BlogToolbar({
  defaultSearch = "",
  defaultStatus = "all",
  onSearchChange,
  onStatusChange,
  onFilterClick,
}: BlogToolbarProps) {
  const [search, setSearch] = useState(defaultSearch);
  const [status, setStatus] = useState(defaultStatus);

  const handleSearchChange = (value: string) => {
    setSearch(value);
    onSearchChange?.(value);
  };

  const handleStatusChange = (
    e: React.ChangeEvent<HTMLSelectElement>
  ) => {
    const value = e.target.value as
      | "all"
      | "published"
      | "draft"
      | "archived";

    setStatus(value);
    onStatusChange?.(value);
  };

  return (
    <Card className="p-5">
      <div className="grid gap-4 lg:grid-cols-3">
        <SearchInput
          value={search}
          placeholder="Search blogs..."
          onChange={(e) => handleSearchChange(e.target.value)}
          onClear={() => handleSearchChange("")}
        />

        <Select
          value={status}
          onChange={handleStatusChange}
        >
          <option value="all">All Status</option>
          <option value="published">Published</option>
          <option value="draft">Draft</option>
          <option value="archived">Archived</option>
        </Select>

        <Button
          variant="outline"
          leftIcon={<Filter size={18} />}
          onClick={onFilterClick}
        >
          More Filters
        </Button>
      </div>
    </Card>
  );
}