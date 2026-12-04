// Garde-fous SEO et GEO : chaque guide publié est annoncé aux IA (llms.txt) et a son image de partage.
import { describe, expect, it } from "vitest";
import { existsSync, readdirSync, readFileSync } from "node:fs";

const guides = readdirSync("src/pages/blog")
  .filter((f) => f.endsWith(".astro") && f !== "index.astro")
  .map((f) => f.replace(/\.astro$/, ""));
const llms = readFileSync("public/llms.txt", "utf-8");

describe("référencement des guides", () => {
  it.each(guides)("%s est listé dans llms.txt", (slug) => {
    expect(llms).toContain(`https://dvkstudio.fr/blog/${slug}/`);
  });

  it.each(guides)("%s a une image de partage (python3 scripts/og-images.py)", (slug) => {
    expect(existsSync(`public/images/og/${slug}.jpg`)).toBe(true);
  });

  it("llms.txt ne parle plus de 3D ni de durée d'échange", () => {
    expect(llms).not.toMatch(/\b3D\b/);
    expect(llms).not.toMatch(/\b(20|30)\s?min/i);
  });
});
