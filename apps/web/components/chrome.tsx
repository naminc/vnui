"use client";
import Link from "next/link";
import { Input } from "./ui/input";
import { useEffect, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import {
  Search,
  Sun,
  Moon,
  X,
  Menu,
  Check,
  Copy,
  Terminal,
  Command,
} from "lucide-react";
import { catalog } from "@/lib/catalog";
import { normalizeVietnamese } from "@vnui/registry/lib/search";
import { usePathname } from "next/navigation";
export function Wordmark() {
  return (
    <span className="wordmark">
      <i className="brandmark" aria-hidden="true">
        <b />
        <b />
        <b />
      </i>
      vn<span>/</span>ui
    </span>
  );
}
export function CopyButton({
  text,
  label = "Copy",
}: {
  text: string;
  label?: string;
}) {
  const [state, set] = useState("");
  return (
    <button
      className="icon copy"
      aria-label={state || label}
      title={state || label}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          set("Copied");
        } catch {
          set("Select and copy manually");
        }
        setTimeout(() => set(""), 1600);
      }}
    >
      {state === "Copied" ? <Check /> : <Copy />}
      <span className="sr-only" role="status">
        {state}
      </span>
    </button>
  );
}
export function CommandBox({ value }: { value: string }) {
  return (
    <div className="command">
      <Terminal size={15} />
      <code>{value}</code>
      <CopyButton text={value} />
    </div>
  );
}
export function Header() {
  const [open, setOpen] = useState(false),
    [mobile, setMobile] = useState(false),
    [query, setQuery] = useState("");
  const mobileButton = useRef<HTMLButtonElement>(null);
  const path = usePathname();
  const vi = path.startsWith("/vi/");
  const docs = vi ? "/vi/docs" : "/docs";
  const docsPage = path === docs || path.startsWith(docs + "/");
  useEffect(() => {
    document.documentElement.lang = vi ? "vi" : "en";
  }, [vi]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  const pages = [
    [docs, vi ? "Tài liệu" : "Documentation"],
    [docs + "/installation", vi ? "Cài đặt" : "Installation"],
    [docs + "/components", vi ? "Thành phần" : "Components"],
    [docs + "/cli", "CLI"],
    ["/playground", "Playground"],
    ["/changelog", "Changelog"],
    ...catalog.map((r) => [docs + "/components/" + r[0], r[vi ? 2 : 1]]),
  ];
  const items = pages.filter((r) =>
    normalizeVietnamese(r.join(" ")).includes(normalizeVietnamese(query)),
  );
  return (
    <header>
      <div className="nav wrap">
        <Link aria-label="vn/ui home" href="/">
          <Wordmark />
        </Link>
        <nav aria-label="Main navigation">
          <Link href={docs}>Docs</Link>
          <Link href={docs + "/components"}>Components</Link>
          <Link href="/playground">Playground</Link>
          <Link href="/changelog">Changelog</Link>
        </nav>
        <div className="nav-tools">
          <a
            className={"github-link" + (docsPage ? " github-docs" : "")}
            href="https://github.com/naminc/vnui"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={
              vi
                ? "Kho mã nguồn GitHub (mở tab mới)"
                : "GitHub repository (opens in a new tab)"
            }
            title="GitHub repository"
          >
            GitHub
          </a>
          <Dialog.Root
            open={open}
            onOpenChange={(v) => {
              setOpen(v);
              setQuery("");
            }}
          >
            <Dialog.Trigger
              aria-label={vi ? "Tìm tài liệu… K" : "Search documentation… K"}
              className="search-trigger"
            >
              <Search size={15} />
              <span>{vi ? "Tìm tài liệu…" : "Search documentation…"}</span>
              <kbd>
                <Command size={10} /> K
              </kbd>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="veil" />
              <Dialog.Content
                aria-describedby={undefined}
                className="search-dialog"
              >
                <Dialog.Title>
                  {vi ? "Tìm tài liệu" : "Search documentation"}
                </Dialog.Title>
                <div className="search-line">
                  <Search size={17} />
                  <Input
                    autoFocus
                    aria-label={vi ? "Tìm trang" : "Search pages"}
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={
                      vi ? "Tên thành phần…" : "Find a page or component…"
                    }
                  />
                  <Dialog.Close
                    className="icon"
                    aria-label={vi ? "Đóng tìm kiếm" : "Close search"}
                  >
                    <X />
                  </Dialog.Close>
                </div>
                <div className="search-results">
                  {items.map(([url, title]) => (
                    <Link key={url} href={url} onClick={() => setOpen(false)}>
                      {title}
                    </Link>
                  ))}
                  {!items.length && (
                    <p role="status">
                      {vi ? "Không tìm thấy kết quả." : "No matching pages."}
                    </p>
                  )}
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
          {docsPage && (
            <div
              className="header-langs"
              role="group"
              aria-label={vi ? "Ngôn ngữ tài liệu" : "Documentation language"}
            >
              <Link
                lang="en"
                aria-label="EN English"
                aria-current={!vi ? "page" : undefined}
                href={vi ? path.slice(3) : path}
              >
                EN
              </Link>
              <Link
                lang="vi"
                aria-label="VI Tiếng Việt"
                aria-current={vi ? "page" : undefined}
                href={vi ? path : "/vi" + path}
              >
                VI
              </Link>
            </div>
          )}
          <button
            className="icon"
            aria-label={vi ? "Đổi giao diện sáng/tối" : "Toggle color theme"}
            onClick={() => {
              const t = document.documentElement.dataset.theme !== "light";
              document.documentElement.dataset.theme = t ? "light" : "dark";
              try {
                localStorage.setItem("theme", t ? "light" : "dark");
              } catch {}
            }}
          >
            <Sun className="sun" />
            <Moon className="moon" />
          </button>
          <button
            ref={mobileButton}
            aria-label={vi ? "Bật/tắt điều hướng" : "Toggle navigation"}
            aria-expanded={mobile}
            aria-controls={mobile ? "mobile-navigation" : undefined}
            className="icon mobile-nav"
            onClick={() => setMobile(!mobile)}
            onKeyDown={(event) => {
              if (event.key === "Escape") setMobile(false);
            }}
          >
            <Menu />
          </button>
        </div>
      </div>
      {mobile && (
        <div
          id="mobile-navigation"
          className="mobile-links"
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              setMobile(false);
              mobileButton.current?.focus();
            }
          }}
        >
          {pages.slice(0, 6).map(([u, t]) => (
            <Link key={u} href={u} onClick={() => setMobile(false)}>
              {t}
            </Link>
          ))}
          {docsPage && (
            <a
              href="https://github.com/naminc/vnui"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobile(false)}
            >
              GitHub
            </a>
          )}
        </div>
      )}
    </header>
  );
}
export function Footer() {
  return (
    <footer>
      <div className="wrap foot">
        <Link href="/">
          <Wordmark />
        </Link>
        <span>Built for Vietnam. Made for developers.</span>
        <Link href="/docs">Docs</Link>
        <a href="https://github.com/naminc/vnui">GitHub</a>
        <a href="/license.txt">MIT License</a>
      </div>
    </footer>
  );
}
