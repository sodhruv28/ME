import { expect, test } from "@playwright/test";
import { projects } from "../lib/projects";

test("section numbering, project badges and social preview", async ({ page, request }) => {
  await page.goto("/");
  const labels = await page.locator(".inspo-section-index").allTextContents();
  expect(labels.map(label => label.slice(0, 2))).toEqual(["01", "02", "03", "04", "05", "06", "07"]);
  for (const [index, project] of projects.entries()) {
    const article = page.locator("#work article").nth(index);
    await expect(article.locator(".inspo-work-tech span")).toHaveText(project.stack);
    await expect(article.locator(".inspo-work-link")).toHaveAttribute("href", project.external ?? project.link!);
  }
  const image = await page.locator('meta[property="og:image"]').getAttribute("content");
  const preview = await request.get(new URL(image!).pathname);
  expect(preview.headers()["content-type"]).toContain("image/png");
});

for (const width of [320, 390, 768, 1024, 1440]) {
  test(`layout and navigation at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    const overflow = await page.locator("h1 span, h1 strong, h2, h3, a, button, .inspo-stat, .inspo-tech-pills span").evaluateAll(nodes =>
      nodes.filter(node => {
        const rect = node.getBoundingClientRect();
        return rect.width && (rect.left < -1 || rect.right > innerWidth + 1);
      }).map(node => node.textContent)
    );
    expect(overflow).toEqual([]);
    if (width <= 850) {
      const menu = page.locator(".menu-toggle");
      await menu.click();
      await expect(menu).toHaveAttribute("aria-expanded", "true");
      await page.keyboard.press("Escape");
      await expect(menu).toBeFocused();
      await menu.click();
    }
    await page.getByRole("link", { name: /^Projects/ }).click();
    await expect(page.locator("#work h2")).toBeInViewport();
    await expect(page.locator(".mobile-nav")).toBeHidden();
    await expect(page.locator("#contact a[href^='mailto:']")).toBeVisible();
  });
}

test("motion reveals projects on navigation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveClass(/lenis/);
  await page.getByRole("link", { name: /^Projects/ }).click();
  await expect(page.locator("#work h2")).toBeInViewport();
  await expect(page.locator(".inspo-work-copy").first()).toHaveCSS("opacity", "1");
});

test("contact API rejects invalid submissions", async ({ request }) => {
  const response = await request.post("/api/contact", { data: {} });
  expect(response.status()).toBe(400);
});

test("contact form retains errors and resets on success", async ({ page }) => {
  await page.goto("/");
  const form = page.locator("#contact form");
  test.skip(await form.count() === 0, "Email-only build");
  await page.locator("#contact summary").click();
  await page.route("**/api/contact", route => route.fulfill({ status: 503, json: { error: "Try again" } }));
  await page.getByLabel("Name", { exact: true }).fill("Test");
  await page.getByLabel("Email", { exact: true }).fill("test@example.com");
  await page.getByLabel("Subject", { exact: true }).fill("Inquiry");
  await page.getByLabel("Message", { exact: true }).fill("Hello");
  await form.getByRole("button").click();
  await expect(form.getByRole("status")).toHaveText("Try again");
  await expect(form.locator("textarea")).toHaveValue("Hello");
  await page.route("**/api/contact", route => route.fulfill({ json: { success: true } }));
  await form.getByRole("button").click();
  await expect(form.getByRole("status")).toContainText("sent");
  await expect(form.locator("textarea")).toHaveValue("");
});
