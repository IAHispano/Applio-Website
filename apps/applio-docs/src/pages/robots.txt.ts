import { createRobotsEndpoint } from "@blaisewf/astro-docs/endpoints";
import type { APIRoute } from "astro";
import { ecosystem } from "../../../../shared/ecosystem";

export const GET: APIRoute = createRobotsEndpoint({
	siteUrl: ecosystem.links.docs,
});
