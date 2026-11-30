import Link from "next/link";
import {
  BookOpen,
  Boxes,
  Braces,
  MonitorSmartphone,
  Scale,
  GitPullRequest,
} from "lucide-react";
import { CommandBox } from "@/components/chrome";
import { Gallery } from "@/components/gallery";
import { pageMeta } from "@/lib/meta";
export const metadata = pageMeta("Vietnamese UI components", "/");
export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-inner">
          <div className="intro">
            <Link className="release" href="/changelog">
              <i />
              v0.1.0 <em /> Initial release <span>›</span>
            </Link>
            <h1>
              Built for Vietnam.
              <br />
              <span>Made for developers.</span>
            </h1>
            <p>
              Beautiful, open-source UI components built for Vietnamese
              applications. Powered by React, TypeScript, and Tailwind CSS.
            </p>
            <div className="actions">
              <Link className="btn primary" href="/docs/installation">
                <BookOpen />
                Get Started
              </Link>
              <Link className="btn" href="/docs/components">
                <Boxes />
                Browse Components
              </Link>
            </div>
            <CommandBox value="npx @naminc/vnui@latest init" />
          </div>
          <div
            className="hero-art"
            role="img"
            aria-label="A dotted map of Vietnam with markers for Hà Nội, Đà Nẵng and Hồ Chí Minh"
          />
        </div>
      </section>
      <section className="wrap showcase">
        <div className="eyebrow">
          <i />
          COMPONENT SHOWCASE
        </div>
        <div className="section-heading">
          <div>
            <h2>Explore the components</h2>
            <p>Interactive previews. Real components. Yours to customize.</p>
          </div>
          <Link className="all-link" href="/docs/components">
            View all components <span>↗</span>
          </Link>
        </div>
        <Gallery />
      </section>
      <section className="wrap principles">
        {[
          [
            Braces,
            "Own the source",
            "Install individual components into your project and edit the TypeScript directly.",
          ],
          [
            MonitorSmartphone,
            "Local by design",
            "Format inputs, search addresses and generate payment codes on the device.",
          ],
          [
            Scale,
            "Free and open source",
            "Use the library in personal and commercial projects under the MIT license.",
          ],
        ].map(([Icon, title, body]) => {
          const I = Icon as typeof Braces;
          return (
            <article key={String(title)}>
              <I size={20} />
              <h3>{String(title)}</h3>
              <p>{String(body)}</p>
            </article>
          );
        })}
      </section>
      <section className="wrap contribute">
        <GitPullRequest />
        <div>
          <h2>Contribute to vn/ui</h2>
          <p>
            Help improve a component, test a boundary case or translate the
            docs.
          </p>
        </div>
        <a className="btn" href="/contributing.txt">
          Contribution guide
        </a>
      </section>
    </>
  );
}
