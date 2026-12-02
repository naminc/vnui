import Link from "next/link";
import { pageMeta } from "@/lib/meta";
export const metadata = pageMeta("Changelog", "/changelog");
export default function Page() {
  return (
    <div className="wrap standard reading">
      <h1>Changelog</h1>
      <p>Changes to the library, registry and documentation.</p>
      <hr />
      <small>2 December 2026</small>
      <h2>0.1.5 · Windows CLI dependency patch</h2>
      <p>
        The CLI now uses patched cross-spawn 7.1.0 when installing component
        dependencies on Windows. Component source and commands are unchanged.
      </p>
      <hr />
      <small>2 December 2026</small>
      <h2>0.1.4 · Installation documentation</h2>
      <p>
        The npm package README now starts with installing component source into
        an existing React app. The website and project README explain the same
        three-step workflow. Component and CLI behavior are unchanged.
      </p>
      <hr />
      <small>2 December 2026</small>
      <h2>0.1.3 · TypeScript 7 support</h2>
      <p>
        The CLI now installs components in TypeScript 7 projects, including
        projects with inherited component aliases. Browser checks cover
        Chromium, Firefox and WebKit. Component APIs are unchanged.
      </p>
      <hr />
      <small>1 December 2026</small>
      <h2>0.1.2 · Input alignment</h2>
      <p>
        The npm package now includes the corrected composite input styles.
        Currency Input, Phone Input and Bank Selector use one aligned outer
        border. Component APIs are unchanged.
      </p>
      <hr />
      <small>1 December 2026</small>
      <h2>0.1.1 · Package update</h2>
      <p>
        The published npm package now has an updated README, a registry catalog
        with the production website as its homepage, and corrected package
        metadata. Component APIs are unchanged.
      </p>
      <hr />
      <small>30 November 2026</small>
      <h2>0.1.0 · Initial release</h2>
      <p>
        Eight editable React components, English and Vietnamese documentation,
        an offline component installer and interactive previews.
      </p>
      <p>
        The address directory includes the September 2026 snapshot. The calendar
        supports Vietnamese civil dates from 1976 through 2099.
      </p>
      <Link className="btn" href="/docs/installation">
        Installation guide
      </Link>
    </div>
  );
}
