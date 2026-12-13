import { getCollection } from "astro:content";
import { createSitemapEndpoint } from "@blaisewf/astro-docs/endpoints";
import type { APIRoute } from "astro";
import { ecosystem } from "../../../../shared/ecosystem";

export const GET: APIRoute = createSitemapEndpoint(
	() => getCollection("docs"),
	{
		siteUrl: ecosystem.links.docs,
		basePath: "/",
	},
);
