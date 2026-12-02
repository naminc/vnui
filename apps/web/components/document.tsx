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
const phoneExample = `import { useState } from "react";
import { PhoneInput } from "./components/vnui/components/phone-input";

export function App() {
  const [phone, setPhone] = useState("");
  return <PhoneInput value={phone} onValueChange={setPhone} />;
}`;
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
      ? ["requirements", "package", "configuration"]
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
    package: tr("Quick start", "Bắt đầu nhanh"),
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
            <p>
              {tr(
                "The Code tab uses the common @/* alias. Import the copied file from the directory in vnui.json if your app uses a different path.",
                "Tab Code dùng alias @/* phổ biến. Hãy nhập file đã cài từ thư mục ghi trong vnui.json nếu project của bạn dùng đường dẫn khác.",
              )}
            </p>
            {heading("installation")}
            <p>
              <Link className="under" href={root + "/installation"}>
                {tr("Initialize vn/ui", "Khởi tạo vn/ui")}
              </Link>
              {tr(
                " in your app, then add this component.",
                " trong ứng dụng rồi thêm thành phần này.",
              )}
            </p>
            <Code text={"npx @naminc/vnui@latest add " + row[0]} />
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
                {row[0] !== "vietqr" && (
                  <>
                    <tr>
                      <td>
                        <code>value, defaultValue</code>
                      </td>
                      <td>
                        <code>{rec.valueType}</code>
                      </td>
                      <td>
                        {tr(
                          "Controlled value or initial uncontrolled value.",
                          "Giá trị có kiểm soát hoặc giá trị khởi tạo không kiểm soát.",
                        )}
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <code>onValueChange</code>
                      </td>
                      <td>
                        <code>(value) =&gt; void</code>
                      </td>
                      <td>
                        {tr(
                          "Receives the next value; connect it to form state or React Hook Form Controller.",
                          "Nhận giá trị mới; nối với state biểu mẫu hoặc Controller của React Hook Form.",
                        )}
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <code>label, name, disabled, className</code>
                      </td>
                      <td>
                        <code>string, string, boolean, string</code>
                      </td>
                      <td>
                        {tr(
                          "Visible label, form name, disabled state and CSS class.",
                          "Nhãn hiển thị, tên trường, trạng thái tắt và lớp CSS.",
                        )}
                      </td>
                    </tr>
                  </>
                )}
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
              {row[0] === "vietqr"
                ? tr(
                    "The generated image has an accessible description. Download links are keyboard reachable.",
                    "Ảnh QR có mô tả cho công cụ trợ năng. Có thể dùng bàn phím để đến liên kết tải.",
                  )
                : tr(
                    "Fields have visible labels and keyboard focus. Searchable selectors support typing, arrow keys, Enter and Escape; date controls use browser keyboard behavior.",
                    "Các trường có nhãn hiển thị và có thể lấy focus bằng bàn phím. Ô chọn tìm kiếm hỗ trợ nhập, phím mũi tên, Enter và Escape; ô ngày dùng phím theo trình duyệt.",
                  )}
            </p>
            <p>{rec.feedback[vi ? 1 : 0]}</p>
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
                "Start in an existing React 19 and TypeScript app with CSS imports, an ES2020 or newer target, and Node.js 22.14 or newer for the CLI.",
                "Bắt đầu trong ứng dụng React 19 và TypeScript có hỗ trợ nhập CSS, target từ ES2020 và Node.js từ 22.14 để chạy CLI.",
              )}
            </p>
            <p>
              {tr(
                "Tailwind CSS and shadcn/ui are optional. Installed components include their own stylesheet.",
                "Tailwind CSS và shadcn/ui là tùy chọn. Component đã cài có sẵn stylesheet.",
              )}
            </p>
            {heading("package")}
            <p>
              {tr(
                "Run these commands from your app root. @naminc/vnui provides the vnui installer; it copies source into your project.",
                "Chạy các lệnh sau từ thư mục gốc của ứng dụng. Gói @naminc/vnui cung cấp CLI vnui để chép source vào project.",
              )}
            </p>
            <ol className="install-steps">
              <li>
                <h3>
                  {tr(
                    "1. Initialize the destination",
                    "1. Khởi tạo đường dẫn cài",
                  )}
                </h3>
                <p>
                  {tr(
                    "The CLI creates vnui.json and resolves any existing TypeScript or shadcn component alias.",
                    "CLI tạo vnui.json và xác định alias component TypeScript hoặc shadcn nếu có.",
                  )}
                </p>
                <Code text="npx @naminc/vnui@latest init" />
              </li>
              <li>
                <h3>{tr("2. Add a component", "2. Thêm component")}</h3>
                <p>
                  {tr(
                    "This copies Phone Input and its shared files. Run list to see all eight component names.",
                    "Lệnh này chép Phone Input và các file dùng chung. Chạy list để xem tên của cả tám component.",
                  )}
                </p>
                <Code text="npx @naminc/vnui@latest add phone-input" />
              </li>
              <li>
                <h3>{tr("3. Import and render", "3. Nhập và sử dụng")}</h3>
                <p>
                  {tr(
                    "In src/App.tsx, with the default src/components/vnui destination, import the copied file:",
                    "Trong src/App.tsx, với đường dẫn mặc định src/components/vnui, nhập file đã được chép:",
                  )}
                </p>
                <Code text={phoneExample} />
              </li>
            </ol>
            <p>
              {tr(
                'For a Next.js App Router file using state, add "use client"; as its first line. Adjust the import to match vnui.json if your alias or directory differs.',
                'Với file Next.js App Router có dùng state, thêm "use client"; ở dòng đầu. Sửa đường dẫn import theo vnui.json nếu alias hoặc thư mục của bạn khác.',
              )}
            </p>
            {heading("configuration")}
            <p>
              {tr(
                "The installed TypeScript, CSS and data belong to your app. Edit the source or the --vn-input, --vn-ink, --vn-border and --vn-focus CSS variables. Existing edited files require confirmation before replacement; use --overwrite only when intended. Pass --cwd to select another app directory.",
                "TypeScript, CSS và dữ liệu sau khi cài thuộc ứng dụng của bạn. Chỉnh source hoặc các biến CSS --vn-input, --vn-ink, --vn-border và --vn-focus. CLI yêu cầu xác nhận trước khi thay file đã sửa; chỉ dùng --overwrite khi thật sự muốn ghi đè. Dùng --cwd để chọn thư mục ứng dụng khác.",
              )}
            </p>
            <p>
              {tr(
                "If you moved a pnpm app after installing dependencies, run pnpm install in its new location before add. Maintainers can find local pack and repository setup in the contribution guide.",
                "Nếu đã chuyển thư mục project pnpm sau khi cài dependency, chạy pnpm install tại vị trí mới trước khi dùng add. Người đóng góp có thể xem cách đóng gói cục bộ và thiết lập repo trong hướng dẫn đóng góp.",
              )}{" "}
              <a className="under" href="/contributing.txt">
                {tr("Contribution guide", "Hướng dẫn đóng góp")}
              </a>
            </p>
          </>
        ) : segment === "cli" ? (
          <>
            {heading("commands")}
            <Code
              text={
                "npx @naminc/vnui@latest list\nnpx @naminc/vnui@latest init\nnpx @naminc/vnui@latest add address-picker bank-selector"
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
            <p>
              {tr(
                "In your existing app, initialize the CLI and add only the component you need. Import the copied source from the path in vnui.json.",
                "Trong ứng dụng sẵn có, khởi tạo CLI và chỉ thêm component bạn cần. Nhập source đã cài từ đường dẫn trong vnui.json.",
              )}
            </p>
            <Code
              text={
                "npx @naminc/vnui@latest init\nnpx @naminc/vnui@latest add phone-input"
              }
            />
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
