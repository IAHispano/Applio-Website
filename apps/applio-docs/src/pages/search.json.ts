import { getCollection } from "astro:content";
import { createSearchEndpoint } from "@blaisewf/astro-docs/search";
import { docsConfig } from "../docs.config";

export const GET = createSearchEndpoint(() => getCollection("docs"), {
	basePath: docsConfig.basePath,
});
