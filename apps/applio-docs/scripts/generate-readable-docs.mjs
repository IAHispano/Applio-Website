import { fileURLToPath } from "node:url";
import { generateReadableDocs } from "@blaisewf/astro-docs/readable-docs";

const result = await generateReadableDocs({
	distDir: fileURLToPath(new URL("../dist/", import.meta.url)),
	siteTitle: "Applio documentation",
	summary:
		"Official documentation for Applio Desktop and the Gradio interface: installation, voice conversion, training, audio tools, and troubleshooting.",
	notes:
		"Desktop and Gradio have different controls and runtime locations. Preserve interface and platform distinctions, and use the CLI reference for supported command syntax. Each Markdown page links to its canonical HTML source.",
});

console.log(
	`Generated ${result.count} readable Markdown pages, llms.txt, and llms-full.txt.`,
);
