import Link from "next/link";
import { preload } from "react-dom";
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
  preload("/vietnam.svg", { as: "image", fetchPriority: "high" });
  return (
    <>
      <section className="hero">
        <div className="wrap hero-inner">
          <div className="intro">
            <Link className="release" href="/changelog">
              <i />
              v0.1.5 <em /> Latest release <span>›</span>
            </Link>
            <h1>
              Built for Vietnam.
              <br />
              <span>Made for developers.</span>
            </h1>
            <p>
              Open-source React and TypeScript components for Vietnamese apps.
              Add only what you need and own the installed source.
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
      <section className="wrap start-flow" aria-labelledby="start-heading">
        <div className="eyebrow">
          <i />
          START IN YOUR PROJECT
        </div>
        <div className="section-heading">
          <div>
            <h2 id="start-heading">Install. Import. Build.</h2>
            <p>The CLI copies editable source into your existing React app.</p>
          </div>
          <Link className="all-link" href="/docs/installation">
            Installation guide <span>↗</span>
          </Link>
        </div>
        <ol className="start-steps">
          <li>
            <span>01 / Initialize</span>
            <code>npx @naminc/vnui@latest init</code>
            <p>Choose the source directory in your app.</p>
          </li>
          <li>
            <span>02 / Add</span>
            <code>npx @naminc/vnui@latest add phone-input</code>
            <p>Copy one component and its required files.</p>
          </li>
          <li>
            <span>03 / Use</span>
            <code>
              {
                'import { PhoneInput } from "./components/vnui/components/phone-input"'
              }
            </code>
            <p>Use this path from src/App.tsx, then customize the source.</p>
          </li>
        </ol>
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
