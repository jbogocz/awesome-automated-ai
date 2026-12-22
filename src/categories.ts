import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { parse as parseYaml } from "yaml";

export interface CategoryInfo {
  id: string;
  name: string;
  section: string;
  description: string;
}

export interface Manifest {
  sections: string[];
  categories: CategoryInfo[];
}

const DEFAULT_PATH = resolve(import.meta.dirname, "./categories.yaml");

export function loadManifest(path: string = DEFAULT_PATH): Manifest {
  const raw = readFileSync(path, "utf-8");
  const parsed = parseYaml(raw) as Partial<Manifest>;
  if (!Array.isArray(parsed.categories) || parsed.categories.length === 0) {
    throw new Error(`Manifest ${path} has no categories`);
  }
  return {
    sections: parsed.sections ?? [],
    categories: parsed.categories.map((c) => ({
      id: c.id,
      name: c.name,
      section: c.section,
      description: c.description ?? "",
    })),
  };
}
