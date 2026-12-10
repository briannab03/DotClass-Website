import { cleanup, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CAREERS_PAGE_ENABLED } from "../src/constants/features";
import { APPROVED_FIREBASE_SPEC } from "./helpers/approved-spec";
import { renderAppAt } from "./helpers/render-app";
import { exists, readText } from "./helpers/repository";

const publicRoutes = [
  "/",
  "/about",
  "/services",
  "/software-technical-support",
  ...(CAREERS_PAGE_ENABLED ? ["/careers" as const] : []),
  "/contact",
] as const;

describe("rendered production metadata", () => {
  it.each(publicRoutes)("renders canonical metadata for %s", (route) => {
    renderAppAt(route);
    const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const expected = route === "/"
      ? `${APPROVED_FIREBASE_SPEC.canonicalOrigin}/`
      : `${APPROVED_FIREBASE_SPEC.canonicalOrigin}${route}`;

    expect(canonical).not.toBeNull();
    expect(canonical?.href).toBe(expected);
  });

  it("renders a substantive description on the home route", () => {
    renderAppAt("/");
    const description = document.head.querySelector<HTMLMetaElement>('meta[name="description"]');
    expect(description?.content.length ?? 0).toBeGreaterThanOrEqual(40);
  });

  it("exposes Careers navigation and its route only when enabled", () => {
    renderAppAt("/");
    expect(screen.queryAllByRole("link", { name: /careers/i }).length > 0)
      .toBe(CAREERS_PAGE_ENABLED);
    cleanup();

    renderAppAt("/about");
    expect(screen.queryAllByRole("link", { name: /careers/i }).length > 0)
      .toBe(CAREERS_PAGE_ENABLED);
    cleanup();

    renderAppAt("/careers");
    if (CAREERS_PAGE_ENABLED) {
      expect(screen.getByRole("heading", { name: /current openings/i })).toBeVisible();
    } else {
      expect(screen.getByRole("heading", { name: /page not found/i })).toBeVisible();
      const robots = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]');
      expect(robots?.content).toBe("noindex, nofollow");
    }
  });

  it("links the Home scroll cue to its next section", () => {
    renderAppAt("/");
    const cue = screen.getByRole("link", { name: /scroll down to learn more/i });

    expect(cue).toHaveAttribute("href", "#home-approach");
    expect(document.getElementById("home-approach")).not.toBeNull();
    cleanup();
  });

  it("links the About scroll cue to its next section", () => {
    renderAppAt("/about");
    const cue = screen.getByRole("link", { name: /scroll to explore/i });

    expect(cue).toHaveAttribute("href", "#about-services");
    expect(document.getElementById("about-services")).not.toBeNull();
    cleanup();
  });

  it("links the Services hero action to the services catalog", () => {
    renderAppAt("/services");
    const link = screen.getByRole("link", { name: /explore our services/i });

    expect(link).toHaveAttribute("href", "#digital-services");
    expect(document.getElementById("digital-services")).not.toBeNull();
    expect(screen.queryByRole("link", { name: /scroll to explore/i })).not.toBeInTheDocument();
  });

  it("adds a direct Tech Support link and route-specific metadata", () => {
    renderAppAt("/software-technical-support");
    const description = document.head.querySelector<HTMLMetaElement>('meta[name="description"]');

    expect(screen.getByRole("link", { name: "Tech Support" })).toHaveAttribute(
      "href",
      "/software-technical-support",
    );
    expect(screen.getByRole("heading", { name: /software technical support/i })).toBeVisible();
    expect(document.title).toBe("Software Technical Support | DotClass");
    expect(description?.content).toMatch(/remote and in-person software technical support/i);
  });

  it("describes DotClass as a digital-services and support company on About", () => {
    renderAppAt("/about");

    expect(screen.getByRole("heading", { name: /tech that works for everyone/i })).toBeVisible();
    expect(screen.getByText(/businesses and individuals get more from technology/i)).toBeVisible();
    expect(screen.getByRole("heading", { name: /build your digital presence/i })).toBeVisible();
    expect(screen.getByRole("heading", { name: /make work flow better/i })).toBeVisible();
    expect(screen.getByRole("heading", { name: /get support with tech/i })).toBeVisible();
    expect(screen.queryByText(/students empowered|countries reached|satisfaction rate/i))
      .not.toBeInTheDocument();
  });
});

describe("robots and sitemap discovery", () => {
  const robots = readText("public/robots.txt");
  const sitemap = readText("public/sitemap.xml");

  it("publishes canonical robots and sitemap files", () => {
    expect(exists("public/robots.txt")).toBe(true);
    expect(robots).toContain("User-agent: *");
    expect(robots).toContain("Allow: /");
    expect(robots).toContain(
      `Sitemap: ${APPROVED_FIREBASE_SPEC.canonicalOrigin}/sitemap.xml`,
    );
    expect(exists("public/sitemap.xml")).toBe(true);
  });

  it("lists every public route with canonical HTTPS URLs", () => {
    for (const route of publicRoutes) {
      const expected = route === "/"
        ? `${APPROVED_FIREBASE_SPEC.canonicalOrigin}/`
        : `${APPROVED_FIREBASE_SPEC.canonicalOrigin}${route}`;
      expect(sitemap, `Sitemap must include ${route}`).toContain(`<loc>${expected}</loc>`);
    }
    if (!CAREERS_PAGE_ENABLED) {
      expect(sitemap).not.toContain("/careers");
    }
    expect(sitemap).not.toMatch(/<loc>http:|localhost|firebaseapp\.com|web\.app/i);
  });
});

describe("rendered soft-404 behavior", () => {
  it("renders a visible noindex page without an unmatched-route warning", () => {
    const originalWarn = console.warn;
    let emittedUnmatchedRouteWarning = false;
    const warningSpy = vi.spyOn(console, "warn").mockImplementation((...args) => {
      if (String(args[0]).includes("No routes matched location")) {
        emittedUnmatchedRouteWarning = true;
        return;
      }
      originalWarn(...args);
    });

    try {
      renderAppAt("/this-route-does-not-exist");
    } finally {
      warningSpy.mockRestore();
    }

    const heading = screen.queryByRole("heading", { name: /not found|404/i });
    const robots = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]');
    const directives = robots?.content.toLowerCase().split(",").map((item) => item.trim()) ?? [];
    expect({
      hasVisibleHeading: Boolean(heading),
      hasNoindex: directives.includes("noindex"),
      emittedUnmatchedRouteWarning,
    }).toEqual({
      hasVisibleHeading: true,
      hasNoindex: true,
      emittedUnmatchedRouteWarning: false,
    });
  });
});
