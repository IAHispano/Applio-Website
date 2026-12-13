import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import imageParagraphs from "@blaisewf/astro-docs/rehype-image-paragraphs";
import { ecosystem } from "../../shared/ecosystem.ts";

export default defineConfig({
	site: ecosystem.links.docs,
	trailingSlash: "ignore",
	integrations: [mdx({ rehypePlugins: [imageParagraphs] })],
});
