import { Playground } from "@/components/gallery";
import { pageMeta } from "@/lib/meta";
export const metadata = pageMeta("Playground", "/playground");
export default function Page() {
  return (
    <div className="wrap standard">
      <div className="eyebrow">
        <i />
        WORKSPACE
      </div>
      <h1>Playground</h1>
      <p>Explore component behavior with your own inputs.</p>
      <Playground />
    </div>
  );
}
