import Link from "next/link";
import { pageMeta } from "@/lib/meta";
export const metadata = pageMeta("Changelog", "/changelog");
export default function Page() {
  return (
    <div className="wrap standard reading">
      <h1>Changelog</h1>
      <p>Changes to the library, registry and documentation.</p>
      <hr />
      <small>1 December 2026</small>
      <h2>0.1.1 · Package update</h2>
      <p>
        The published npm package now has an updated README, a registry catalog
        with the production website as its homepage, and corrected package
        metadata. Component APIs are unchanged.
      </p>
      <h2>Since 0.1.1 · Unreleased</h2>
      <p>
        Composite inputs now use one aligned outer border in the website
        previews and current registry source. This visual fix is not included in
        the published npm 0.1.1 tarball.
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
