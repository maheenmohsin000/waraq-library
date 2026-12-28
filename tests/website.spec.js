import { test, expect } from "@playwright/test";

const pages = [
  "/",
  "/library",
  "/poetry",
  "/about",
  "/contact",
  "/bookmarks",
  "/search",
];

const books = [
  "khamosh-lafz",
  "yadon-ka-safar",
  "ehsas",
  "dil-ki-baat",
  "khwabon-ki-duniya",
  "bikhre-lamhe",
  "roshni",
  "naqsh-e-wafa",
];

// PAGE AVAILABILITY

for (const route of pages) {
  test(`Page loads ${route}`, async ({ page }) => {
    const response = await page.goto(route);

    expect(response?.status()).toBe(200);

    await expect(page.locator("body")).toBeVisible();

    await expect(page).toHaveTitle(/.+/);

    await expect(
      page.locator("body")
    ).not.toContainText("Application error");
  });
}

// HOMEPAGE

test("Homepage content", async ({ page }) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", { level: 1 }).first()
  ).toBeVisible();

  await expect(
    page.getByText("مطالعہ شروع کریں").first()
  ).toBeVisible();
});

// URDU AND RTL

test("Urdu language and RTL direction", async ({
  page,
}) => {
  await page.goto("/");

  const html = page.locator("html");

  await expect(html).toHaveAttribute("lang", "ur");

  await expect(html).toHaveAttribute("dir", "rtl");
});

// LIBRARY

test("Library contains book links", async ({
  page,
}) => {
  await page.goto("/library");

  const links = page.locator(
    'main a[href^="/books/"]:visible'
  );

  await expect(links.first()).toBeVisible();

  expect(await links.count()).toBeGreaterThan(0);
});

// BOOK DETAILS

for (const id of books) {
  test(`Book details ${id}`, async ({ page }) => {
    const response = await page.goto(`/books/${id}`);

    expect(response?.status()).toBe(200);

    await expect(
      page.locator(`a[href^="/reader/${id}"]`).first()
    ).toBeVisible();
  });
}

// READER

for (const id of books) {
  test(`Reader opens ${id}`, async ({ page }) => {
    const response = await page.goto(`/reader/${id}`);

    expect(response?.status()).toBe(200);

    await expect(
      page.getByRole("button").first()
    ).toBeAttached();

    await expect(
      page.locator("body")
    ).not.toContainText("Application error");
  });
}

// PDF FILES

for (const id of books) {
  test(`PDF available ${id}`, async ({ request }) => {
    const response = await request.get(
      `/pdfs/${id}.pdf`
    );

    expect(response.status()).toBe(200);

    expect(response.headers()["content-type"])
      .toContain("application/pdf");

    const file = await response.body();

    expect(file.subarray(0, 5).toString())
      .toBe("%PDF-");
  });
}

// URDU SEARCH

test("Urdu search", async ({ page }) => {
  await page.goto("/search?q=خواب");

  await expect(
    page.locator("main")
  ).toContainText("خواب");
});

// ROMAN URDU SEARCH

test("Roman Urdu search", async ({ page }) => {
  await page.goto("/search?q=khamosh");

  await expect(
    page.locator("main")
  ).toContainText("خاموش لفظ");
});

// POETRY

test("Poetry archive", async ({ page }) => {
  await page.goto("/poetry");

  await expect(
    page.locator("main")
  ).toContainText("غزل");

  await expect(
    page.locator("main")
  ).toContainText("نظم");
});

// BOOKMARK PERSISTENCE

test("Saved book appears in bookmarks", async ({
  page,
}) => {
  await page.goto("/");

  await page.evaluate(() => {
    localStorage.setItem(
      "waraq-book-bookmarks",
      JSON.stringify(["khamosh-lafz"])
    );
  });

  await page.goto("/bookmarks");

  const savedBooksTab = page
    .locator("button.bookmarks-tab")
    .filter({
      hasText: "محفوظ کتابیں",
    });

  await expect(savedBooksTab).toBeVisible();

  await expect(
    savedBooksTab.locator(".bookmarks-tab-count")
  ).toHaveText("۱");

  await savedBooksTab.click();

  await expect(savedBooksTab).toHaveAttribute(
    "aria-pressed",
    "true"
  );

  await expect(
    page.locator("#bookmarks-section-title")
  ).toHaveText("محفوظ کتابیں");

  await expect(
    page.locator(
      'main h3 a[href="/books/khamosh-lafz"]'
    )
  ).toHaveText("خاموش لفظ");
});

// CONTACT FORM

test("Contact form exists", async ({ page }) => {
  await page.goto("/contact");

  const form = page.locator("main form");

  await expect(form.first()).toBeVisible();

  await expect(
    form.locator("textarea").first()
  ).toBeVisible();
});

// RESPONSIVE LAYOUT

for (const route of pages) {
  test(`No horizontal overflow ${route}`, async ({
    page,
  }) => {
    await page.goto(route);

    await page.evaluate(() => document.fonts.ready);

    const overflow = await page.evaluate(() => {
      return (
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth
      );
    });

    expect(overflow).toBeLessThanOrEqual(2);
  });
}

// 404 PAGE

test("404 page", async ({ page }) => {
  const response = await page.goto(
    "/this-page-does-not-exist"
  );

  expect(response?.status()).toBe(404);
});

// SEO

test("Robots file", async ({ request }) => {
  const response = await request.get("/robots.txt");

  expect(response.status()).toBe(200);

  expect(await response.text()).toMatch(/sitemap/i);
});

test("Sitemap file", async ({ request }) => {
  const response = await request.get("/sitemap.xml");

  expect(response.status()).toBe(200);

  expect(await response.text()).toContain("<urlset");
});

// CONSOLE ERRORS

test("Homepage browser errors", async ({ page }) => {
  const errors = [];

  page.on("pageerror", (error) => {
    errors.push(error.message);
  });

  page.on("console", (message) => {
    if (message.type() === "error") {
      errors.push(message.text());
    }
  });

  await page.goto("/");

  await page.waitForLoadState("load");

  await page.evaluate(() => document.fonts.ready);

  expect(errors).toEqual([]);
});