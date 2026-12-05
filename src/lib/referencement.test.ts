// Garde-fous SEO et GEO : chaque guide publié est annoncé aux IA (llms.txt) et a son image de partage.
import { describe, expect, it } from "vitest";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { villes } from "../content/villes";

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

  it.each(villes.map((v) => v.slug))("la page locale %s est listée dans llms.txt", (slug) => {
    expect(llms).toContain(`https://dvkstudio.fr/renovation/${slug}/`);
  });

  it.each(villes.map((v) => [v.slug, v] as const))("la page locale %s cite au moins 3 sources officielles et ne donne aucune durée d'échange", (_s, v) => {
    expect(v.sources.length).toBeGreaterThanOrEqual(3);
    const texte = JSON.stringify(v);
    expect(texte).not.toMatch(/\b(20|30)\s?min/i);
    expect(texte).not.toMatch(/maître d'œuvre(?! ni)/);
  });

  it("llms.txt ne donne aucune durée d'échange et ne présente plus les plans comme des relevés de précision", () => {
    expect(llms).not.toMatch(/\b(20|30)\s?min/i);
    expect(llms).not.toMatch(/iMapper|±\s?2 mm|DWG/i);
  });
});
