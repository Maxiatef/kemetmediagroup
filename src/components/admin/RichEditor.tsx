"use client";

import { EditorContent, useEditor, useEditorState, type Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import TextAlign from "@tiptap/extension-text-align";
import Placeholder from "@tiptap/extension-placeholder";
import Highlight from "@tiptap/extension-highlight";
import { TextStyle, Color } from "@tiptap/extension-text-style";
import { useEffect, useRef, useState } from "react";
import { shapeColors, shapeDataUrl, shapeNames } from "./shapes";
import LinkDialog, { type LinkResult } from "./LinkDialog";

export async function uploadImage(file: File): Promise<string> {
  const fd = new FormData();
  fd.append("file", file);
  const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Upload failed");
  return data.url as string;
}

/** Insert an image and put the cursor on a new line after it, so the next insert never replaces it. */
function insertBlockImage(editor: Editor, src: string, alt: string, title?: string) {
  editor
    .chain()
    .focus()
    .insertContent([{ type: "image", attrs: { src, alt, title: title ?? null } }, { type: "paragraph" }])
    .run();
}

function Btn({
  onClick,
  active,
  disabled,
  title,
  children,
}: {
  onClick: () => void;
  active?: boolean;
  disabled?: boolean;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      title={title}
      aria-label={title}
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      disabled={disabled}
      className={`grid h-9 min-w-9 place-items-center rounded-lg px-2 text-[14px] transition-colors disabled:opacity-30 ${
        active ? "bg-ink text-white" : "text-ink-2 hover:bg-chip"
      }`}
    >
      {children}
    </button>
  );
}

const Sep = () => <span className="mx-1 h-6 w-px bg-line" />;

const textColors = ["#0e0e0e", "#3a3a3a", "#7a7a78", "#8a8d93", "#1d4ed8", "#15803d", "#b91c1c"];

function Toolbar({ editor }: { editor: Editor }) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [menu, setMenu] = useState<"shapes" | "color" | null>(null);
  const [shapeColor, setShapeColor] = useState(shapeColors[0].value);
  const [busy, setBusy] = useState(false);

  const s = useEditorState({
    editor,
    selector: ({ editor: e }) => ({
      block: e.isActive("heading", { level: 1 })
        ? "h1"
        : e.isActive("heading", { level: 2 })
          ? "h2"
          : e.isActive("heading", { level: 3 })
            ? "h3"
            : "p",
      bold: e.isActive("bold"),
      italic: e.isActive("italic"),
      underline: e.isActive("underline"),
      strike: e.isActive("strike"),
      highlight: e.isActive("highlight"),
      link: e.isActive("link"),
      bullet: e.isActive("bulletList"),
      ordered: e.isActive("orderedList"),
      quote: e.isActive("blockquote"),
      left: e.isActive({ textAlign: "left" }),
      center: e.isActive({ textAlign: "center" }),
      right: e.isActive({ textAlign: "right" }),
      justify: e.isActive({ textAlign: "justify" }),
      canUndo: e.can().undo(),
      canRedo: e.can().redo(),
    }),
  });

  const chain = () => editor.chain().focus();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k" && editor.isFocused) {
        e.preventDefault();
        openLinkRef.current();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [editor]);

  async function onFiles(files: FileList | null) {
    if (!files?.length) return;
    setBusy(true);
    try {
      for (const f of Array.from(files)) {
        const url = await uploadImage(f);
        insertBlockImage(editor, url, f.name.replace(/\.[^.]+$/, ""));
      }
    } catch (e) {
      alert(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setBusy(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  const [linkDlg, setLinkDlg] = useState<{ from: number; to: number; href?: string; text: string } | null>(null);

  function openLink() {
    // If the cursor is inside an existing link, edit the whole link.
    if (editor.isActive("link")) editor.chain().extendMarkRange("link").run();
    const { from, to } = editor.state.selection;
    setLinkDlg({
      from,
      to,
      href: editor.getAttributes("link").href as string | undefined,
      text: editor.state.doc.textBetween(from, to, " "),
    });
  }

  function applyLink(r: LinkResult) {
    if (!linkDlg) return;
    const range = { from: linkDlg.from, to: linkDlg.to };
    if ("remove" in r) {
      editor.chain().focus().setTextSelection(range).extendMarkRange("link").unsetLink().run();
    } else {
      const attrs = { href: r.href, target: r.newTab ? "_blank" : null };
      if (range.from === range.to) {
        editor
          .chain()
          .focus()
          .insertContentAt(range.from, { type: "text", text: r.text, marks: [{ type: "link", attrs }] })
          .insertContent(" ")
          .run();
      } else {
        editor.chain().focus().setTextSelection(range).extendMarkRange("link").setLink(attrs).run();
      }
    }
    setLinkDlg(null);
  }
  const openLinkRef = useRef(openLink);
  openLinkRef.current = openLink;

  return (
    <div className="sticky top-0 z-20 flex flex-wrap items-center gap-0.5 rounded-t-[20px] border-b border-line bg-white/95 p-2 backdrop-blur">
      <select
        value={s.block}
        onChange={(e) => {
          const v = e.target.value;
          if (v === "p") chain().setParagraph().run();
          else chain().toggleHeading({ level: Number(v[1]) as 1 | 2 | 3 }).run();
        }}
        className="h-9 rounded-lg bg-chip px-2 text-[14px] outline-none"
        title="Text style"
      >
        <option value="p">Normal text</option>
        <option value="h1">Heading 1</option>
        <option value="h2">Heading 2</option>
        <option value="h3">Heading 3</option>
      </select>
      <Sep />
      <Btn title="Bold (Ctrl+B)" active={s.bold} onClick={() => chain().toggleBold().run()}>
        <b>B</b>
      </Btn>
      <Btn title="Italic (Ctrl+I)" active={s.italic} onClick={() => chain().toggleItalic().run()}>
        <i className="font-serif">I</i>
      </Btn>
      <Btn title="Underline (Ctrl+U)" active={s.underline} onClick={() => chain().toggleUnderline().run()}>
        <u>U</u>
      </Btn>
      <Btn title="Strikethrough" active={s.strike} onClick={() => chain().toggleStrike().run()}>
        <s>S</s>
      </Btn>
      <Btn title="Highlight" active={s.highlight} onClick={() => chain().toggleHighlight().run()}>
        <span className="rounded bg-[#fff1a8] px-1">H</span>
      </Btn>
      <div className="relative">
        <Btn title="Text color" active={menu === "color"} onClick={() => setMenu(menu === "color" ? null : "color")}>
          <span className="border-b-[3px] border-ink px-0.5 font-semibold">A</span>
        </Btn>
        {menu === "color" && (
          <div className="absolute left-0 top-11 z-30 flex gap-1.5 rounded-xl bg-white p-2 shadow-lg ring-1 ring-line">
            {textColors.map((c) => (
              <button
                key={c}
                type="button"
                title={c}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => {
                  chain().setColor(c).run();
                  setMenu(null);
                }}
                className="size-6 rounded-full ring-1 ring-black/10"
                style={{ background: c }}
              />
            ))}
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => {
                chain().unsetColor().run();
                setMenu(null);
              }}
              className="rounded-md px-2 text-[12px] hover:bg-chip"
            >
              Reset
            </button>
          </div>
        )}
      </div>
      <Btn title="Add link (Ctrl+K)" active={s.link} onClick={openLink}>
        🔗 Link
      </Btn>
      {linkDlg && (
        <LinkDialog
          initialHref={linkDlg.href}
          selectedText={linkDlg.text}
          onClose={() => {
            setLinkDlg(null);
            editor.commands.focus();
          }}
          onSubmit={applyLink}
        />
      )}
      <Sep />
      <Btn title="Align left" active={s.left} onClick={() => chain().setTextAlign("left").run()}>
        ⯇
      </Btn>
      <Btn title="Align center" active={s.center} onClick={() => chain().setTextAlign("center").run()}>
        ≡
      </Btn>
      <Btn title="Align right" active={s.right} onClick={() => chain().setTextAlign("right").run()}>
        ⯈
      </Btn>
      <Btn title="Justify" active={s.justify} onClick={() => chain().setTextAlign("justify").run()}>
        ☰
      </Btn>
      <Sep />
      <Btn title="Bulleted list" active={s.bullet} onClick={() => chain().toggleBulletList().run()}>
        • ―
      </Btn>
      <Btn title="Numbered list" active={s.ordered} onClick={() => chain().toggleOrderedList().run()}>
        1. ―
      </Btn>
      <Btn title="Quote" active={s.quote} onClick={() => chain().toggleBlockquote().run()}>
        ❝
      </Btn>
      <Btn title="Divider line" onClick={() => chain().setHorizontalRule().run()}>
        ―
      </Btn>
      <Sep />
      <Btn title="Insert image" disabled={busy} onClick={() => fileRef.current?.click()}>
        {busy ? "…" : "🖼 Image"}
      </Btn>
      <input ref={fileRef} type="file" accept="image/*" multiple hidden onChange={(e) => onFiles(e.target.files)} />
      <div className="relative">
        <Btn title="Insert shape" active={menu === "shapes"} onClick={() => setMenu(menu === "shapes" ? null : "shapes")}>
          ◆ Shape
        </Btn>
        {menu === "shapes" && (
          <div className="absolute left-0 top-11 z-30 w-[300px] rounded-xl bg-white p-3 shadow-lg ring-1 ring-line">
            <div className="mb-3 flex items-center gap-2 text-[12px] text-mute">
              Color:
              {shapeColors.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  title={c.name}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => setShapeColor(c.value)}
                  className={`size-6 rounded-full ring-2 ${shapeColor === c.value ? "ring-ink" : "ring-transparent"}`}
                  style={{ background: c.value }}
                />
              ))}
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {shapeNames.map((n) => (
                <button
                  key={n}
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => {
                    insertBlockImage(editor, shapeDataUrl(n, shapeColor), n, "shape");
                    setMenu(null);
                  }}
                  className="flex flex-col items-center gap-1 rounded-lg p-2 text-[11px] text-ink-2 hover:bg-chip"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={shapeDataUrl(n, shapeColor)} alt="" className="h-8 w-12 object-contain" />
                  {n}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
      <Sep />
      <Btn title="Undo (Ctrl+Z)" disabled={!s.canUndo} onClick={() => chain().undo().run()}>
        ↶
      </Btn>
      <Btn title="Redo (Ctrl+Y)" disabled={!s.canRedo} onClick={() => chain().redo().run()}>
        ↷
      </Btn>
    </div>
  );
}

/** Word-style editor: headings, formatting, colors, alignment, lists, links, images and shapes. */
export default function RichEditor({ value, onChange }: { value: string; onChange: (html: string) => void }) {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({ link: { openOnClick: false, autolink: true } }),
      Image.configure({ allowBase64: true, inline: false }),
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      Placeholder.configure({ placeholder: "Start writing your article…" }),
      Highlight,
      TextStyle,
      Color,
    ],
    content: value,
    editorProps: {
      attributes: { class: "prose-kemet min-h-[480px] px-6 py-6 outline-none sm:px-10" },
      handleDrop: (view, event) => {
        const files = event.dataTransfer?.files;
        if (!files?.length || !files[0].type.startsWith("image/")) return false;
        event.preventDefault();
        Array.from(files).forEach(async (f) => {
          const url = await uploadImage(f);
          const node = view.state.schema.nodes.image.create({ src: url, alt: f.name });
          view.dispatch(view.state.tr.replaceSelectionWith(node));
        });
        return true;
      },
      handlePaste: (view, event) => {
        const file = Array.from(event.clipboardData?.files || []).find((f) => f.type.startsWith("image/"));
        if (!file) return false;
        event.preventDefault();
        uploadImage(file).then((url) => {
          const node = view.state.schema.nodes.image.create({ src: url, alt: "image" });
          view.dispatch(view.state.tr.replaceSelectionWith(node));
        });
        return true;
      },
    },
    onUpdate: ({ editor: e }) => onChange(e.getHTML()),
  });

  if (!editor) return <div className="min-h-[540px] rounded-[20px] bg-white ring-1 ring-line" />;

  return (
    <div className="rounded-[20px] bg-white ring-1 ring-line" data-lenis-prevent>
      <Toolbar editor={editor} />
      <EditorContent editor={editor} />
    </div>
  );
}
