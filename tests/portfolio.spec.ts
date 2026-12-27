import { expect, test } from "@playwright/test";
import { projects } from "../lib/projects";

test("archive order, featured selection and sitemap", async ({ request }) => {
  const slugs = ["aid-link", "parth-saarthi", "mypartyphotos", "ak-sales-erp", "cylinder-detection", "marif", "ftd-innovations", "sarab-dynamics", "mycardio-connect"];
  expect(projects.map(project => project.slug)).toEqual(slugs);
  expect(projects.filter(project => project.featured).map(project => project.slug)).toEqual(slugs.slice(0, 6));
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect([...sitemap.matchAll(/<loc>https:\/\/sodhruv\.me\/projects\/([^<]+)<\/loc>/g)].map(match => match[1])).toEqual(slugs);
  for (const path of ["/projects/mitravibe", "/projects/mitravibe/share"]) {
    expect((await request.get(path)).status()).toBe(404);
  }
});

test("section numbering, project badges and social preview", async ({ page, request }) => {
  await page.goto("/");
  const labels = await page.locator(".inspo-section-index").allTextContents();
  expect(labels.map(label => label.slice(0, 2))).toEqual(["01", "02", "03", "04", "05", "06", "07"]);
  await expect(page.locator("#work article")).toHaveCount(6);
  await page.getByRole("button", { name: "View All Work" }).click();
  await expect(page.locator("#work article")).toHaveCount(projects.length);
  for (const [index, project] of projects.entries()) {
    const article = page.locator("#work article").nth(index);
    await expect(article.locator(".inspo-work-tech span")).toHaveText(project.stack);
    await expect(article.locator(".inspo-work-link").first()).toHaveAttribute("href", "/projects/" + project.slug);
  }
  await page.getByRole("button", { name: "Show Less" }).click();
  await expect(page.locator("#work article")).toHaveCount(6);
  const image = await page.locator('meta[property="og:image"]').getAttribute("content");
  const preview = await request.get(new URL(image!).pathname);
  expect(preview.headers()["content-type"]).toContain("image/png");
});

for (const width of [320, 360, 390, 430, 768, 1024, 1280, 1440, 1920]) {
  test(`layout and navigation at ${width}px`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("console", event => { if (event.type() === "error") errors.push(event.text()); });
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
    await page.getByRole("link", { name: /^Work\s*\[09\]/ }).click();
    await expect(page.locator("#work h2")).toBeInViewport();
    await expect(page.locator(".mobile-nav")).toBeHidden();
    await expect(page.locator("#contact a[href^='mailto:']")).toBeVisible();
    await expect(page.locator("footer a[href='/resume.pdf']")).toBeVisible();
    await page.getByRole("button", { name: "View All Work" }).click();
    await expect(page.locator("#work article")).toHaveCount(projects.length);
    const clipped = await page.locator(".inspo-work-title, .type-cover, .work-filters").evaluateAll(nodes =>
      nodes.filter(node => node.scrollWidth > node.clientWidth + 1 || node.scrollHeight > node.clientHeight + 1)
        .map(node => node.textContent)
    );
    expect(clipped).toEqual([]);
    for (const image of await page.locator("#work img").all()) {
      await image.scrollIntoViewIfNeeded();
      await image.evaluate(element => (element as HTMLImageElement).decode());
    }
    await page.getByRole("button", { name: /Creative Web/ }).click();
    await expect(page.locator("#work article")).toHaveCount(3);
    await page.locator("#work .inspo-work-link").first().click();
    await expect(page.locator("h1")).toHaveText("MyPartyPhotos");
    await expect(page.locator(".case-cover img")).toHaveAttribute("src", /mypartyphotos\.png/);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.goto("/projects/cylinder-detection");
    await expect(page.locator("h1")).toHaveText("Cylinder Detection & Truck Inspection");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect(errors).toEqual([]);
  });
}

test("motion reveals projects on navigation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveClass(/lenis/);
  await page.getByRole("link", { name: /^Work/ }).click();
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

test("all filters, history and resume", async ({ page, request }) => {
  await page.goto("/#work");
  for (const [i, count] of [6, 7, 2, 1, 2, 3].entries()) {
    await page.locator(".work-filters button").nth(i).click();
    await expect(page.locator("#work article")).toHaveCount(count);
  }
  await page.locator("#work article").last().locator(".inspo-work-link").first().click();
  await expect(page.locator("h1")).toHaveText("Sarab Dynamics");
  await page.goBack();
  await expect(page.locator("#work article")).toHaveCount(3);
  await expect(page.locator("#sarab-dynamics")).toBeInViewport();
  await expect(page.locator(".work-filters [aria-pressed=true]")).toContainText("Creative Web");
  const pdf = await request.get("/resume.pdf");
  expect(pdf.headers()["content-type"]).toContain("application/pdf");
});

test("all case studies, public links, previews and adjacent navigation", async ({ page, request }) => {
  for (const [i, project] of projects.entries()) {
    const path = "/projects/" + project.slug;
    await page.goto(path);
    await expect(page.locator("h1")).toHaveText(project.title);
    await expect(page.locator("link[rel=canonical]")).toHaveAttribute("href", "https://sodhruv.me" + path);
    await expect(page.locator("nav a").first()).toHaveAttribute("href", "/projects/" + projects.at(i - 1)!.slug);
    await expect(page.locator("nav a").last()).toHaveAttribute("href", "/projects/" + projects[(i + 1) % projects.length].slug);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", "https://sodhruv.me" + path + "/share");
    expect((await request.get(path + "/share")).headers()["content-type"]).toContain("image/png");
    if (project.media) await expect.poll(() => page.locator(".case-cover img").evaluate(img => (img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    if (project.liveUrl || project.playStoreUrl) await expect(page.locator(".case .inspo-work-link")).toHaveAttribute("href", project.liveUrl || project.playStoreUrl!);
  }
  await page.getByRole("link", { name: /Next project/ }).click();
  await expect(page.locator("h1")).toHaveText("Aid-Link");
  await page.getByRole("link", { name: /Back to all work/ }).first().click();
  await expect(page.locator("#work h2")).toBeInViewport();
});
