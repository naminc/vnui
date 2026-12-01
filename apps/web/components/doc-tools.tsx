"use client";
import { useState } from "react";
import Link from "next/link";
import * as Tabs from "@radix-ui/react-tabs";
import { CopyButton } from "./chrome";
import { Demo } from "./demos";
import { catalog, type Slug } from "@/lib/catalog";
export function Code({ text }: { text: string }) {
  return (
    <div className="codeblock">
      <pre>
        <code>
          {text
            .split(
              /("[^"\n]*"|'[^'\n]*'|\b(?:import|from|export|default|function|return|const|pnpm|node|npm|vnui)\b)/g,
            )
            .map((s, i) =>
              i % 2 ? (
                <span className="tok" key={i}>
                  {s}
                </span>
              ) : (
                s
              ),
            )}
        </code>
      </pre>
      <CopyButton text={text} />
    </div>
  );
}
export function Preview({
  slug,
  code,
  vi,
}: {
  slug: Slug;
  code: string;
  vi: boolean;
}) {
  return (
    <Tabs.Root defaultValue="preview">
      <Tabs.List className="tabs" aria-label={vi ? "Ví dụ" : "Example"}>
        <Tabs.Trigger value="preview">
          {vi ? "Xem thử" : "Preview"}
        </Tabs.Trigger>
        <Tabs.Trigger value="code">{vi ? "Mã nguồn" : "Code"}</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="preview">
        <div className="stage">
          <Demo slug={slug} vi={vi} />
        </div>
      </Tabs.Content>
      <Tabs.Content value="code">
        <Code text={code} />
      </Tabs.Content>
    </Tabs.Root>
  );
}
export function Sidebar({ vi, segment }: { vi: boolean; segment: string }) {
  const [open, set] = useState(false);
  const root = vi ? "/vi/docs" : "/docs";
  function link(key: string, title: string) {
    return (
      <Link
        key={key}
        aria-current={key === segment ? "page" : undefined}
        href={root + (key ? "/" + key : "")}
      >
        {title}
      </Link>
    );
  }
  return (
    <aside className="side" data-open={open}>
      <button
        className="side-toggle"
        aria-expanded={open}
        onClick={() => set(!open)}
      >
        {vi ? "Danh mục tài liệu" : "Documentation menu"}
      </button>
      <div className="side-inner">
        <div
          className="langs"
          role="group"
          aria-label={vi ? "Ngôn ngữ tài liệu" : "Documentation language"}
        >
          <Link
            lang="en"
            aria-current={!vi ? "page" : undefined}
            href={"/docs/" + segment}
          >
            English
          </Link>
          <Link
            lang="vi"
            aria-current={vi ? "page" : undefined}
            href={"/vi/docs/" + segment}
          >
            Tiếng Việt
          </Link>
        </div>
        <details open>
          <summary>{vi ? "Bắt đầu" : "Getting started"}</summary>
          {link("", vi ? "Giới thiệu" : "Introduction")}
          {link("installation", vi ? "Cài đặt" : "Installation")}
          {link("cli", "CLI")}
        </details>
        <details open>
          <summary>{vi ? "Thành phần" : "Components"}</summary>
          {link("components", vi ? "Danh mục" : "Directory")}
          {catalog.map((r) => link("components/" + r[0], r[vi ? 2 : 1]))}
        </details>
      </div>
    </aside>
  );
}
