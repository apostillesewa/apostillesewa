// `file.md?meta` imports only the frontmatter, keeping article text out of the
// JavaScript that every visitor downloads.
import { readFile } from "node:fs/promises";
import { normalizePost } from "./src/lib/blog-frontmatter";

export function blogMeta() {
  return {
    name: "blog-meta",
    enforce: "pre" as const,
    async load(id: string) {
      if (!id.endsWith(".md?meta")) return null;
      const file = id.slice(0, -"?meta".length);
      const slug = file.replace(/^.*[\\/]([^\\/]+)\.md$/, "$1");
      const { body: _body, ...meta } = normalizePost(slug, await readFile(file, "utf8"));
      this.addWatchFile?.(file);
      return `export default ${JSON.stringify(meta)}`;
    },
  } as { name: string; enforce: "pre"; load(this: any, id: string): Promise<string | null> };
}
