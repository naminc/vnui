import { Document, docsMeta, paths } from "@/components/document";
type Props = { params: Promise<{ path?: string[] }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return paths.map((s) => ({ path: s ? s.split("/") : [] }));
}
export async function generateMetadata({ params }: Props) {
  return docsMeta((await params).path?.join("/") ?? "", false);
}
export default async function Page({ params }: Props) {
  return <Document segment={(await params).path?.join("/") ?? ""} vi={false} />;
}
