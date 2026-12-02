import { test, expect, type Locator, type Page } from "@playwright/test";
const visit = (page: Page, route: string) =>
  page.goto(route, { waitUntil: "networkidle" });
// The static HTML is visible before React attaches handlers, especially in WebKit.
const hydrated = (locator: Locator) =>
  expect
    .poll(() =>
      locator.evaluate((element) =>
        Object.keys(element).some((key) => key.startsWith("__reactProps$")),
      ),
    )
    .toBe(true);
const componentSlugs = [
  "phone-input",
  "currency-input",
  "address-picker",
  "bank-selector",
  "vietqr",
  "tax-code-input",
  "lunar-date-picker",
  "vietnamese-search",
];

test("production metadata uses the deployed origin", async ({
  page,
  request,
}) => {
  await visit(page, "/");
  await expect(page.locator(".release")).toContainText("v0.1.5");
  await expect(
    page.getByRole("group", { name: "Documentation language" }),
  ).toHaveCount(0);
  await expect(
    page.getByRole("link", { name: "GitHub repository (opens in a new tab)" }),
  ).toHaveAttribute("href", "https://github.com/naminc/vnui");
  await expect(
    page.getByRole("contentinfo").getByRole("link", { name: "GitHub" }),
  ).toHaveAttribute("href", "https://github.com/naminc/vnui");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://vnui.vercel.app/",
  );
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBe(true);
  expect(await sitemap.text()).toContain(
    "https://vnui.vercel.app/docs/components/lunar-date-picker/",
  );
  const robots = await request.get("/robots.txt");
  expect(await robots.text()).toContain("https://vnui.vercel.app/sitemap.xml");
  const registry = await request.get("/r/registry.json");
  expect((await registry.json()).homepage).toBe("https://vnui.vercel.app");
});

test("changelog shows the published patch and its input fix", async ({
  page,
}) => {
  await visit(page, "/changelog/");
  await expect(
    page.getByRole("heading", { name: "0.1.5 · Windows CLI dependency patch" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "0.1.4 · Installation documentation" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "0.1.3 · TypeScript 7 support" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "0.1.2 · Input alignment" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "0.1.1 · Package update" }),
  ).toBeVisible();
  await expect(page.locator("main")).toContainText(
    "The npm package now includes the corrected composite input styles",
  );
});

test("all public routes load without browser errors or mobile overflow", async ({
  context,
}) => {
  test.setTimeout(240_000);
  const errors: string[] = [];
  async function check(route: string, width?: number) {
    const page = await context.newPage();
    if (width) await page.setViewportSize({ width, height: 900 });
    page.on("pageerror", (error) => errors.push(`${route}: ${error.message}`));
    page.on("response", (response) => {
      if (
        response.status() >= 400 &&
        response.url().startsWith("http://127.0.0.1:4188/")
      ) {
        errors.push(`${route}: ${response.status()} ${response.url()}`);
      }
    });
    const response = await visit(page, route);
    expect(response?.status(), route).toBe(200);
    await expect(page.locator("main h1")).toBeVisible();
    const slug = componentSlugs.find((name) =>
      route.endsWith(`/components/${name}/`),
    );
    if (slug) {
      await expect(page.locator("main")).toContainText(
        `npx @naminc/vnui@latest add ${slug}`,
      );
      await expect(page.locator("table.props tbody tr").first()).toBeVisible();
    }
    if (width) {
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - innerWidth,
      );
      expect(overflow, `${route} at ${width}px`).toBeLessThanOrEqual(1);
    }
    await page.close();
  }
  const routes = ["/", "/playground/", "/changelog/"];
  for (const prefix of ["/docs", "/vi/docs"]) {
    routes.push(
      `${prefix}/`,
      `${prefix}/installation/`,
      `${prefix}/components/`,
      `${prefix}/cli/`,
    );
    routes.push(
      ...componentSlugs.map((slug) => `${prefix}/components/${slug}/`),
    );
  }
  for (const route of routes) {
    await check(route);
  }
  for (const width of [320, 375, 621, 768, 1280]) {
    for (const route of [
      "/",
      "/docs/components/lunar-date-picker/",
      "/vi/docs/components/address-picker/",
    ]) {
      await check(route, width);
    }
  }
  expect(errors).toEqual([]);
});
test("search shortcut, docs tabs and language navigation", async ({ page }) => {
  await visit(page, "/");
  await page.keyboard.press("Control+k");
  const box = page.getByRole("dialog");
  await expect(box).toBeVisible();
  await box.getByRole("textbox").fill("Phone Input");
  await box.getByRole("link", { name: "Phone Input" }).click();
  await expect(
    page.getByRole("heading", { name: "Phone Input", exact: true }),
  ).toBeVisible();
  await page.getByRole("tab", { name: "Code", exact: true }).click();
  await expect(page.getByRole("tabpanel")).toContainText(
    "import { PhoneInput }",
  );
  const language = page
    .locator("header")
    .getByRole("group", { name: "Documentation language" });
  await expect(language.getByRole("link", { name: "English" })).toHaveAttribute(
    "aria-current",
    "page",
  );
  await language.getByRole("link", { name: "Tiếng Việt" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Số điện thoại",
  );
  await expect(
    page
      .getByRole("group", { name: "Ngôn ngữ tài liệu" })
      .getByRole("link", { name: "Tiếng Việt" }),
  ).toHaveAttribute("aria-current", "page");
  await expect(page.locator("html")).toHaveAttribute("lang", "vi");
  const vietnameseHtml = await page.request.get(
    "/vi/docs/components/phone-input/",
  );
  expect(await vietnameseHtml.text()).toMatch(/<html lang="vi"/);
  await page
    .getByRole("group", { name: "Ngôn ngữ tài liệu" })
    .getByRole("link", { name: "English" })
    .click();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});
test("search and documentation tabs work by keyboard", async ({ page }) => {
  await visit(page, "/");
  await page.keyboard.press("Control+k");
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("textbox")).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await visit(page, "/docs/components/phone-input/");
  const preview = page.getByRole("tab", { name: "Preview", exact: true });
  await preview.focus();
  await preview.press("ArrowRight");
  await expect(
    page.getByRole("tab", { name: "Code", exact: true }),
  ).toHaveAttribute("aria-selected", "true");
});
test("landing CTA leads to three install steps in English and Vietnamese", async ({
  page,
}) => {
  await visit(page, "/");
  const start = page.locator(".start-flow");
  await expect(start.locator("li")).toHaveCount(3);
  await expect(start).toContainText("npx @naminc/vnui@latest add phone-input");
  await page.getByRole("link", { name: "Get Started" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Installation",
  );
  const steps = page.locator(".install-steps li");
  await expect(steps).toHaveCount(3);
  await expect(steps.nth(0)).toContainText("npx @naminc/vnui@latest init");
  await expect(steps.nth(1)).toContainText(
    "npx @naminc/vnui@latest add phone-input",
  );
  await expect(steps.nth(2)).toContainText(
    "./components/vnui/components/phone-input",
  );
  await expect(page.locator("main")).toContainText(
    "Tailwind CSS and shadcn/ui are optional",
  );
  await visit(page, "/vi/docs/installation/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Cài đặt");
  await expect(page.locator(".install-steps li")).toHaveCount(3);
  await expect(page.locator("main")).toContainText(
    "Tailwind CSS và shadcn/ui là tùy chọn",
  );
});

test("introduction links are separated from the install command", async ({
  page,
}) => {
  for (const width of [375, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of ["/docs/", "/vi/docs/"]) {
      await visit(page, route);
      const code = await page.locator("main .codeblock").boundingBox();
      const links = await page.locator("main .directory").boundingBox();
      expect(code, `${route} code box`).not.toBeNull();
      expect(links, `${route} links box`).not.toBeNull();
      expect(
        links!.y - (code!.y + code!.height),
        `${route} at ${width}px`,
      ).toBeGreaterThanOrEqual(16);
    }
  }
});
test("installation code copies the public CLI command", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: async (value: string) => {
          (window as Window & { copiedText?: string }).copiedText = value;
        },
      },
    });
  });
  await visit(page, "/docs/installation/");
  const button = page.locator(".install-steps li .copy").first();
  await hydrated(button);
  await button.click();
  await expect
    .poll(() =>
      page.evaluate(
        () => (window as Window & { copiedText?: string }).copiedText,
      ),
    )
    .toBe("npx @naminc/vnui@latest init");
});
test("chooses a leap lunar month and emits its Gregorian civil date", async ({
  page,
}) => {
  await visit(page, "/docs/components/lunar-date-picker/");
  await hydrated(page.getByRole("button", { name: "Enter lunar date" }));
  await page.getByRole("button", { name: "Enter lunar date" }).click();
  const leapMonth = page.getByLabel("Leap month");
  const leapBox = await leapMonth.boundingBox();
  expect(leapBox).not.toBeNull();
  expect(leapBox!.width).toBeLessThanOrEqual(20);
  expect(leapBox!.height).toBeLessThanOrEqual(20);
  await expect(page.locator(".vn-lunar-leap")).toHaveCSS("display", "flex");
  await page.getByLabel("Lunar year").fill("2023");
  await page.getByLabel("Lunar month", { exact: true }).fill("2");
  await page.getByLabel("Lunar day").fill("1");
  await leapMonth.check();
  await page.getByRole("button", { name: "Apply date" }).click();
  await expect(page.getByLabel("Gregorian date")).toHaveValue("2023-03-22");
  await expect(page.locator("output")).toContainText("leap month");
});
test("copies the public installation command", async ({
  page,
  context,
  browserName,
}) => {
  if (browserName === "chromium") {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  } else {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, "clipboard", {
        value: {
          writeText: async (value: string) => {
            (window as Window & { copiedText?: string }).copiedText = value;
          },
        },
      });
    });
  }
  await visit(page, "/");
  await page.locator(".command").getByRole("button", { name: "Copy" }).click();
  await expect(page.locator(".command")).toContainText("Copied");
  expect(
    await page.evaluate(
      (native) =>
        native
          ? navigator.clipboard.readText()
          : (window as Window & { copiedText?: string }).copiedText,
      browserName === "chromium",
    ),
  ).toBe("npx @naminc/vnui@latest init");
});
test("native validation rejects out-of-range amounts and malformed phone numbers", async ({
  page,
}) => {
  await visit(page, "/");
  const amount = page.getByRole("textbox", { name: "Amount", exact: true });
  await hydrated(amount);
  await amount.fill("-1");
  await expect(amount).toHaveAttribute("aria-invalid", "true");
  expect(
    await amount.evaluate((input: HTMLInputElement) => input.checkValidity()),
  ).toBe(false);
  const phone = page.getByRole("textbox", { name: "Phone number" });
  await phone.fill("123");
  await phone.blur();
  await expect(phone).toHaveAttribute("aria-invalid", "true");
  await phone.fill("+84912345678");
  expect(
    await phone.evaluate((input: HTMLInputElement) => input.checkValidity()),
  ).toBe(true);
});
test("bank selection works from the keyboard and updates BIN", async ({
  page,
}) => {
  await visit(page, "/");
  const bank = page.getByRole("combobox", { name: "Select bank" });
  await hydrated(bank);
  await bank.fill("dau tu");
  await bank.press("Enter");
  await expect(bank).toHaveValue("BIDV");
  await expect(page.locator(".bank-selector .sample-output")).toContainText(
    "970418",
  );
});
test("composite inputs use one aligned outer border", async ({ page }) => {
  await visit(page, "/");
  for (const component of ["currency-input", "phone-input", "bank-selector"]) {
    const entry = page.locator(`.${component} .vn-entry`).first();
    const input = entry.locator("input:not([type='hidden'])");
    await expect(input).toHaveCSS("border-top-width", "0px");
    await expect(input).toHaveCSS("border-radius", "0px");
    const outer = await entry.boundingBox();
    const inner = await input.boundingBox();
    expect(outer).not.toBeNull();
    expect(inner).not.toBeNull();
    expect(inner!.y).toBeGreaterThanOrEqual(outer!.y);
    expect(inner!.y + inner!.height).toBeLessThanOrEqual(
      outer!.y + outer!.height,
    );
  }
});
test("address cascade clears ward and restricts available results", async ({
  page,
}) => {
  await visit(page, "/docs/components/address-picker/");
  const province = page.getByRole("combobox", {
      name: "Province or municipality",
    }),
    ward = page.getByRole("combobox", { name: "Ward or commune" });
  await hydrated(province);
  await expect(ward).toHaveValue(/Ba Đình/);
  await province.fill("da nang");
  await province.press("Enter");
  await expect(ward).toHaveValue("");
  await ward.fill("hai chau");
  await ward.press("Enter");
  await expect(ward).toHaveValue(/Hải Châu/);
});
test("currency maintains precision and insertion point", async ({ page }) => {
  await visit(page, "/");
  const field = page.getByRole("textbox", { name: "Amount", exact: true });
  await hydrated(field);
  await field.fill("12345678901234567890");
  await expect(field).toHaveValue("12.345.678.901.234.567.890");
  await field.evaluate((e: HTMLInputElement) => e.setSelectionRange(4, 4));
  await field.press("8");
  await expect(field).toHaveValue("123.845.678.901.234.567.890");
  await expect
    .poll(() => field.evaluate((e: HTMLInputElement) => e.selectionStart))
    .toBe(5);
});
test("local QR updates and SVG and PNG downloads", async ({ page }) => {
  const external: string[] = [];
  page.on("request", (r) => {
    if (
      /^https?:/.test(r.url()) &&
      !r.url().startsWith("http://127.0.0.1:4188/")
    )
      external.push(r.url());
  });
  await visit(page, "/docs/components/vietqr/");
  const img = page.getByRole("img", {
    name: "Bank transfer payment instructions",
  });
  await expect(img).toBeVisible();
  for (const name of ["SVG", "Download PNG"]) {
    const [download] = await Promise.all([
      page.waitForEvent("download"),
      page.getByRole("link", { name, exact: true }).click(),
    ]);
    expect(download.suggestedFilename()).toMatch(/vietqr\.(png|svg)/);
  }
  await page.getByRole("textbox", { name: "Account", exact: true }).fill("");
  await expect(img).toHaveCount(0);
  await expect(
    page.getByRole("alert").filter({ hasText: /account/i }),
  ).toBeVisible();
  expect(external).toEqual([]);
});
test("mobile navigation, layout and persistent theme", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await visit(page, "/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(375);
  await page.getByRole("button", { name: "Toggle color theme" }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.getByRole("button", { name: "Toggle navigation" }).click();
  await page
    .locator(".mobile-links")
    .getByRole("link", { name: "Documentation" })
    .click();
  await expect(
    page
      .locator("header")
      .getByRole("group", { name: "Documentation language" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Documentation menu" }).click();
  await page
    .locator(".side")
    .getByRole("link", { name: "Currency Input" })
    .click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Currency Input",
  );
  const codeBlock = page.locator(".codeblock").first();
  const pre = await codeBlock.locator("pre").boundingBox();
  const copy = await codeBlock
    .getByRole("button", { name: "Copy" })
    .boundingBox();
  expect(pre).not.toBeNull();
  expect(copy).not.toBeNull();
  expect(pre!.x + pre!.width).toBeLessThanOrEqual(copy!.x);
});

test("mobile menu closes on Escape and code can receive keyboard focus", async ({
  page,
  browserName,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await visit(page, "/docs/");
  const menu = page.getByRole("button", { name: "Toggle navigation" });
  await menu.focus();
  await menu.press("Space");
  await expect(menu).toHaveAttribute("aria-expanded", "true");
  const firstLink = page
    .locator(".mobile-links")
    .getByRole("link", { name: "Documentation" });
  if (browserName === "webkit") {
    // WebKit's default full-keyboard-access setting can skip links on Tab.
    await firstLink.focus();
  } else {
    await menu.press("Tab");
  }
  await expect(firstLink).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await expect(menu).toBeFocused();

  const code = page.locator("main .codeblock pre").first();
  await code.focus();
  await expect(code).toBeFocused();
  expect(
    await code.evaluate((element) => element.scrollWidth > element.clientWidth),
  ).toBe(true);
});
