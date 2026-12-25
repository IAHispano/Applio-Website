import { createDocsConfig } from "@blaisewf/astro-docs";
import { ecosystem } from "../../../shared/ecosystem";

export const docsConfig = createDocsConfig({
	siteName: "Applio",
	badge: "Docs",
	basePath: "/",
	homeHref: "/",
	logo: {
		src: "/applio-logo.svg",
		width: 22,
		height: 26,
		alt: "",
	},
	favicon: "/favicon.ico",
	loadDefaultFonts: false,
	headerLinks: [
		{
			label: "Website",
			href: ecosystem.links.website,
			external: true,
			icon: "external",
			desktopOnly: true,
		},
		{
			label: "Download Applio",
			href: ecosystem.links.download,
			primary: true,
			icon: "download",
		},
	],
	navigation: [
		{
			title: "Start here",
			items: [
				{ label: "Welcome", href: "/" },
				{
					label: "Applio ecosystem",
					href: ecosystem.links.ecosystem,
					external: true,
				},
				{ label: "Installation", href: "/getting-started/installation/" },
				{ label: "Meet Desktop", href: "/getting-started/desktop/" },
			],
		},
		{
			title: "Voice conversion",
			items: [
				{
					label: "HSVC V5 (VC, One-Shot & TTS)",
					href: "/getting-started/hsvc/",
				},
				{ label: "Convert audio", href: "/getting-started/inference/" },
				{ label: "Realtime", href: "/getting-started/realtime/" },
				{ label: "Text to speech", href: "/getting-started/tts/" },
			],
		},
		{
			title: "Models & training",
			items: [
				{
					label: "Add a voice model",
					href: "/getting-started/installing-inference-models/",
				},
				{ label: "Embedders", href: "/getting-started/embedder/" },
				{
					label: "Training pretrainings",
					href: "/getting-started/pretrained/",
				},
				{ label: "Prepare a dataset", href: "/guides/how-create-datasets/" },
				{ label: "Train a model", href: "/getting-started/training/" },
				{ label: "Voice Blender", href: "/getting-started/voice-blender/" },
				{ label: "TensorBoard", href: "/getting-started/tensorboard/" },
			],
		},
		{
			title: "Audio tools & extensions",
			items: [
				{ label: "Separate audio", href: "/guides/uvr/" },
				{
					label: "Analyze audio & pitch",
					href: "/getting-started/audio-analyzer/",
				},
				{ label: "KaraFan", href: "/guides/karafan/" },
				{ label: "Gradio plugins", href: "/getting-started/plugins/" },
			],
		},
		{
			title: "Manage Applio",
			items: [
				{ label: "Migration & storage", href: "/guides/moving-to-desktop/" },
				{ label: "Troubleshooting", href: "/getting-started/report-error/" },
				{ label: "Cloud workflows", href: "/getting-started/cloud-guides/" },
			],
		},
		{
			title: "Reference",
			items: [
				{
					label: "How voice conversion works",
					href: "/reference/architecture/",
				},
				{ label: "Command-line interface", href: "/reference/cli/" },
				{ label: "Glossary", href: "/reference/glossary/" },
				{ label: "Terms of Use", href: "/tos/" },
			],
		},
	],
	search: {
		provider: "pagefind",
		placeholder: "What would you like to do?",
		emptyStatus: "Search guides, workflows, and reference.",
		noResultsText:
			"No results. Try a different word, such as conversion or installation.",
	},
	seo: {
		siteUrl: ecosystem.links.docs,
		ogImage: "/opengraph-image.png",
		ogImageAlt: "Applio voice conversion documentation",
		publisherName: "Applio",
		publisherUrl: ecosystem.links.website,
		sitemapPath: "/sitemap.xml",
		structuredData: true,
	},
	readableDocs: true,
	ai: {
		runtime: "browser",
		browserModel: "auto",
		contextSearchEndpoint: "/search.json",
		position: "bottom-right",
		mode: "popover",
		buttonLabel: "Ask AI",
		title: "Applio Docs AI",
		welcomeMessage:
			"Ask anything about Applio Desktop, voice conversion, dataset preparation, model training, or CLI flags. Runs 100% locally on your device.",
		suggestedQuestions: [
			"How do I use HSVC V5 for voice conversion, One-Shot cloning, or Native TTS?",
			"How do I install Applio and add a voice model?",
			"How should I prepare a dataset and train a voice model?",
			"What CLI flags are available for inference and training?",
		],
	},
	editUrlBase: `${ecosystem.projects.docs.repository}/edit/main/apps/applio-docs/src/content/docs`,
	defaultFileExtension: ".mdx",
	tocCallout: {
		title: "Need a hand?",
		body: "Get help from the community and share voice conversion workflows.",
		href: ecosystem.links.discord,
		linkLabel: "Join the community →",
		external: true,
	},
	theme: {
		bg: "#09090b",
		surface: "#121214",
		surfaceElevated: "#151517",
		text: "#f5f5f5",
		textBody: "#e7e5e4",
		textMuted: "#a3a3a3",
		fontSans: '"Syne Variable", ui-sans-serif, system-ui, sans-serif',
		fontMono: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
		radius: "10px",
	},
});
