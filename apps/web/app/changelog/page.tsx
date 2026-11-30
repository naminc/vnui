import Link from "next/link";
import { pageMeta } from "@/lib/meta";
export const metadata = pageMeta("Changelog", "/changelog");
export default function Page() {
  return (
    <div className="wrap standard reading">
      <h1>Changelog</h1>
      <p>Changes to the library, registry and documentation.</p>
      <hr />
      <small>30 November 2026</small>
      <h2>0.1.0 · Initial local release</h2>
      <p>
        Eight editable React components, English and Vietnamese documentation,
        an offline component installer and interactive previews.
      </p>
      <p>
        The address directory includes the September 2026 snapshot. The calendar
        supports Vietnamese civil dates from 1976 through 2099.
      </p>
      <Link className="btn" href="/docs/installation">
        Local installation guide
      </Link>
    </div>
  );
}
