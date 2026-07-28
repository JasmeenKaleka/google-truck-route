"use client";

import { useState } from "react";
import type { Editor } from "@tiptap/react";
import {
  Undo2,
  Redo2,
  Bold,
  Italic,
  Underline as UnderlineIcon,
  Highlighter,
  List,
  ListOrdered,
  Quote,
  Heading1,
  Heading2,
  Heading3,
  Link2,
} from "lucide-react";

import Button from "@/components/admin/ui/button";
import LinkDialog from "./link-dialog";

interface ToolbarProps {
  editor: Editor | null;
}

export default function Toolbar({
  editor,
}: ToolbarProps) {
  const [linkDialogOpen, setLinkDialogOpen] = useState(false);

  if (!editor) return null;

  function openLinkDialog() {
    setLinkDialogOpen(true);
  }

 function handleLinkSubmit(url: string) {
  if (!editor) return;

  editor
    .chain()
    .focus()
    .extendMarkRange("link")
    .setLink({
      href: url,
    })
    .run();

  setLinkDialogOpen(false);
}

  return (
    <>
      <div className="flex flex-wrap gap-2 border-b border-slate-200 bg-slate-50 p-3">

        <Button
          type="button"
          variant="outline"
          onClick={() => editor.chain().focus().undo().run()}
        >
          <Undo2 size={16} />
        </Button>

        <Button
          type="button"
          variant="outline"
          onClick={() => editor.chain().focus().redo().run()}
        >
          <Redo2 size={16} />
        </Button>

        <Button
          type="button"
          variant={
            editor.isActive("heading", { level: 1 })
              ? "primary"
              : "outline"
          }
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 1 }).run()
          }
        >
          <Heading1 size={16} />
        </Button>

        <Button
          type="button"
          variant={
            editor.isActive("heading", { level: 2 })
              ? "primary"
              : "outline"
          }
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 2 }).run()
          }
        >
          <Heading2 size={16} />
        </Button>

        <Button
          type="button"
          variant={
            editor.isActive("heading", { level: 3 })
              ? "primary"
              : "outline"
          }
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 3 }).run()
          }
        >
          <Heading3 size={16} />
        </Button>

        <Button
          type="button"
          variant={
            editor.isActive("bold")
              ? "primary"
              : "outline"
          }
          onClick={() =>
            editor.chain().focus().toggleBold().run()
          }
        >
          <Bold size={16} />
        </Button>

        <Button
          type="button"
          variant={
            editor.isActive("italic")
              ? "primary"
              : "outline"
          }
          onClick={() =>
            editor.chain().focus().toggleItalic().run()
          }
        >
          <Italic size={16} />
        </Button>

        <Button
          type="button"
          variant={
            editor.isActive("underline")
              ? "primary"
              : "outline"
          }
          onClick={() =>
            editor.chain().focus().toggleUnderline().run()
          }
        >
          <UnderlineIcon size={16} />
        </Button>

        <Button
          type="button"
          variant={
            editor.isActive("highlight")
              ? "primary"
              : "outline"
          }
          onClick={() =>
            editor.chain().focus().toggleHighlight().run()
          }
        >
          <Highlighter size={16} />
        </Button>

        <Button
          type="button"
          variant={
            editor.isActive("link")
              ? "primary"
              : "outline"
          }
          onClick={openLinkDialog}
        >
          <Link2 size={16} />
        </Button>

        <Button
          type="button"
          variant={
            editor.isActive("bulletList")
              ? "primary"
              : "outline"
          }
          onClick={() =>
            editor.chain().focus().toggleBulletList().run()
          }
        >
          <List size={16} />
        </Button>

        <Button
          type="button"
          variant={
            editor.isActive("orderedList")
              ? "primary"
              : "outline"
          }
          onClick={() =>
            editor.chain().focus().toggleOrderedList().run()
          }
        >
          <ListOrdered size={16} />
        </Button>

        <Button
          type="button"
          variant={
            editor.isActive("blockquote")
              ? "primary"
              : "outline"
          }
          onClick={() =>
            editor.chain().focus().toggleBlockquote().run()
          }
        >
          <Quote size={16} />
        </Button>
      </div>

      <LinkDialog
        open={linkDialogOpen}
        initialValue={
          editor.getAttributes("link").href ?? ""
        }
        onClose={() => setLinkDialogOpen(false)}
        onSubmit={handleLinkSubmit}
      />
    </>
  );
}