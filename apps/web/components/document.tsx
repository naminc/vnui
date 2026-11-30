import Link from "next/link";
import { notFound } from "next/navigation";
import { catalog, entry } from "@/lib/catalog";
import { reference } from "@/lib/reference";
import { Code, Preview, Sidebar } from "./doc-tools";
import { pageMeta } from "@/lib/meta";
export const paths = [
  "",
  "installation",
  "cli",
  "components",
  ...catalog.map((r) => "components/" + r[0]),
];
const pack = "pnpm install\npnpm registry\ncd packages/cli\nnpm pack";
const install =
  "npm install --save-dev /path/to/naminc-vnui-0.1.0.tgz\nnpx --no-install vnui init\nnpx --no-install vnui add phone-input";
const publicInstall =
  "npx @naminc/vnui@latest init\nnpx @naminc/vnui@latest list\nnpx @naminc/vnui@latest add phone-input";
function title(key: string, vi: boolean) {
  return (
    entry(key.split("/")[1])?.[vi ? 2 : 1] ??
    {
      "": vi ? "Giới thiệu" : "Introduction",
      installation: vi ? "Cài đặt" : "Installation",
      cli: "CLI",
      components: vi ? "Danh mục thành phần" : "Component directory",
    }[key] ??
    "Docs"
  );
}
export function docsMeta(key: string, vi: boolean) {
  return pageMeta(
    title(key, vi),
    (vi ? "/vi" : "") + "/docs" + (key ? "/" + key : ""),
  );
}
export function Document({ segment, vi }: { segment: string; vi: boolean }) {
  if (!paths.includes(segment)) notFound();
  const tr = (a: string, b: string) => (vi ? b : a);
  const root = vi ? "/vi/docs" : "/docs";
  const row = entry(segment.split("/")[1]);
  const rec = row && reference[row[0]];
  const i = paths.indexOf(segment);
  const sections = row
    ? ["preview", "installation", "variants", "api", "accessibility"]
    : segment === "installation"
      ? ["requirements", "package", "install"]
      : segment === "cli"
        ? ["commands", "configuration"]
        : segment === "components"
          ? ["directory"]
          : ["overview", "start"];
  const labels: Record<string, string> = {
    preview: tr("Preview", "Xem thử"),
    installation: tr("Installation", "Cài đặt"),
    variants: tr("Usage and variants", "Cách dùng và biến thể"),
    api: "API",
    accessibility: tr("Accessibility", "Trợ năng"),
    requirements: tr("Requirements", "Yêu cầu"),
    package: tr("Pack the CLI", "Đóng gói CLI"),
    install: tr("Install a component", "Cài thành phần"),
    commands: tr("Commands", "Các lệnh"),
    configuration: tr("Configuration", "Cấu hình"),
    directory: tr("Components", "Thành phần"),
    overview: tr("Overview", "Tổng quan"),
    start: tr("Getting started", "Bắt đầu"),
  };
  const heading = (id: string) => <h2 id={id}>{labels[id]}</h2>;
  return (
    <div className="docs wrap" lang={vi ? "vi" : "en"}>
      <Sidebar vi={vi} segment={segment} />
      <article>
        <div className="crumb">
          vn/ui　/　{tr("Docs", "Tài liệu")}
          {row ? "　/　" + labels.directory : ""}
        </div>
        <h1>{title(segment, vi)}</h1>
        {row && rec ? (
          <>
            <p>{row[vi ? 4 : 3]}</p>
            {heading("preview")}
            <Preview
              slug={row[0]}
              vi={vi}
              code={`'use client';\nimport { ${rec.name} } from "@/components/vnui/components/${row[0]}";\n\nexport default function Example() {\n  return <${rec.name} ${rec.props} />;\n}`}
            />
            {heading("installation")}
            <p>
              <Link className="under" href={root + "/installation"}>
                {tr("Install the local CLI", "Cài CLI cục bộ")}
              </Link>
              {tr(
                " in your app, then run this command.",
                " trong ứng dụng rồi chạy lệnh sau.",
              )}
            </p>
            <Code text={"npx --no-install vnui add " + row[0]} />
            {heading("variants")}
            <p>{vi ? rec.vi : rec.en}</p>
            <Code text={`<${rec.name} ${rec.variant} />`} />
            {row[0] === "address-picker" && (
              <p>
                {tr(
                  "For an audited historical crosswalk, supply legacyDefaultValue and legacyCrosswalk. Keys use province/district/ward codes separated by slashes. Each mapped destination must exist in the loaded snapshot.",
                  "Để dùng bảng đối chiếu cũ, truyền legacyDefaultValue và legacyCrosswalk. Khóa gồm mã tỉnh/huyện/xã cách nhau bằng dấu gạch chéo. Địa chỉ đích phải tồn tại trong bộ dữ liệu đang dùng.",
                )}
              </p>
            )}
            {row[0] === "address-picker" && (
              <a className="under" href="/sources/address-data.txt">
                {tr(
                  "Dataset sources and version",
                  "Nguồn và phiên bản dữ liệu",
                )}
              </a>
            )}
            {heading("api")}
            <table className="props">
              <thead>
                <tr>
                  <th>Prop</th>
                  <th>{tr("Type", "Kiểu")}</th>
                  <th>{tr("Behavior", "Chức năng")}</th>
                </tr>
              </thead>
              <tbody>
                {rec.rows.map((r) => (
                  <tr key={r[0]}>
                    <td>
                      <code>{r[0]}</code>
                    </td>
                    <td>
                      <code>{r[1].replaceAll("⏐", "|")}</code>
                    </td>
                    <td>{r[vi ? 3 : 2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p>
              {row[0] === "vietqr"
                ? tr(
                    "Set className to style the figure. Input errors are announced inline.",
                    "Dùng className để định kiểu. Lỗi dữ liệu hiển thị ngay tại mã QR.",
                  )
                : tr(
                    "Use value and onValueChange for controlled fields, including React Hook Form Controller. Use defaultValue for standalone fields. label, name, disabled and className customize the field.",
                    "Dùng value và onValueChange cho trường có kiểm soát hoặc Controller của React Hook Form. Dùng defaultValue cho trường độc lập. Có thể truyền label, name, disabled và className.",
                  )}
            </p>
            {heading("accessibility")}
            <p>
              {tr(
                "Each control has a visible label. Use Tab to move between controls. Searchable selectors accept typing, arrow keys, Enter and Escape. Native date fields follow the keyboard conventions of your browser.",
                "Mỗi trường có nhãn hiển thị. Dùng Tab để di chuyển. Với danh sách tìm kiếm, nhập từ khóa, dùng phím mũi tên, Enter và Escape. Trường ngày dùng phím theo trình duyệt.",
              )}
            </p>
          </>
        ) : segment === "components" ? (
          <>
            {heading("directory")}
            <div className="directory">
              {catalog.map((r) => (
                <Link key={r[0]} href={root + "/components/" + r[0]}>
                  <strong>{r[vi ? 2 : 1]}</strong>
                  <p>{r[vi ? 4 : 3]}</p>
                </Link>
              ))}
            </div>
          </>
        ) : segment === "installation" ? (
          <>
            {heading("requirements")}
            <p>
              {tr(
                "Use Node.js 22.14 or later, Corepack and a React 19 TypeScript app with CSS imports and an ES2020 or newer target. The following commands build the CLI from this checkout.",
                "Dùng Node.js từ 22.14, Corepack và ứng dụng React 19 với TypeScript, hỗ trợ nhập CSS và target từ ES2020. Các lệnh sau đóng gói CLI từ kho mã hiện tại.",
              )}
            </p>
            {heading("package")}
            <Code text={pack} />
            {heading("install")}
            <p>
              {tr(
                "Run these commands in your app. Replace the archive path with the actual path printed by npm pack. The CLI copies editable source into your project.",
                "Chạy trong thư mục ứng dụng. Thay đường dẫn bằng vị trí tệp do npm pack tạo. CLI sao chép mã nguồn để bạn chỉnh sửa.",
              )}
            </p>
            <Code text={install} />
            <p>
              {tr(
                "The @naminc/vnui npm release is pending. Use the local archive for this version.",
                "Phiên bản này dùng gói cục bộ trong khi chờ phát hành trên npm.",
              )}
            </p>
            <h2>{tr("After the npm release", "Sau khi phát hành trên npm")}</h2>
            <p>
              {tr(
                "Once the published package is verified with npm view @naminc/vnui version, use these commands in your React TypeScript app. The CLI command remains vnui.",
                "Sau khi xác minh gói đã phát hành bằng npm view @naminc/vnui version, hãy chạy các lệnh sau trong ứng dụng React TypeScript. Lệnh CLI vẫn là vnui.",
              )}
            </p>
            <Code text={publicInstall} />
          </>
        ) : segment === "cli" ? (
          <>
            {heading("commands")}
            <Code
              text={
                "npx --no-install vnui list\nnpx --no-install vnui init\nnpx --no-install vnui add address-picker bank-selector"
              }
            />
            {heading("configuration")}
            <p>
              {tr(
                "init reads your TypeScript and shadcn aliases. Edit directory in vnui.json to choose another location inside the project. add installs missing QR dependencies with npm, pnpm, Yarn or Bun. Existing edits require confirmation. Pass --overwrite for intentional replacement or --cwd to select the app directory.",
                "init đọc bí danh TypeScript và shadcn. Sửa directory trong vnui.json để chọn thư mục trong dự án. add cài phụ thuộc QR bằng npm, pnpm, Yarn hoặc Bun. Ghi đè cần xác nhận. Dùng --overwrite để thay thế hoặc --cwd để chọn thư mục ứng dụng.",
              )}
            </p>
            <Link className="under" href={root + "/installation"}>
              {labels.installation}
            </Link>
          </>
        ) : (
          <>
            {heading("overview")}
            <p>
              {tr(
                "vn/ui provides editable React components for Vietnamese forms, payments and calendars. Each component ships with its TypeScript source, local data and styles. Your application can use it offline after installation.",
                "vn/ui cung cấp thành phần React cho biểu mẫu, thanh toán và lịch Việt Nam. Mỗi thành phần đi kèm mã TypeScript, dữ liệu cục bộ và kiểu dáng. Ứng dụng có thể dùng ngoại tuyến sau khi cài đặt.",
              )}
            </p>
            {heading("start")}
            <div className="directory">
              {["installation", "components", "cli"].map((k) => (
                <Link key={k} href={root + "/" + k}>
                  {title(k, vi)}
                </Link>
              ))}
            </div>
          </>
        )}
        <div className="docpage-links">
          {i > 0 && (
            <Link href={root + "/" + paths[i - 1]}>
              {tr("Previous", "Trước")} · {title(paths[i - 1], vi)}
            </Link>
          )}
          {i < paths.length - 1 && (
            <Link href={root + "/" + paths[i + 1]}>
              {tr("Next", "Tiếp")} · {title(paths[i + 1], vi)}
            </Link>
          )}
        </div>
      </article>
      <aside className="toc">
        <strong>{tr("On this page", "Trong trang này")}</strong>
        {sections.map((s) => (
          <a key={s} href={"#" + s}>
            {labels[s]}
          </a>
        ))}
      </aside>
    </div>
  );
}
