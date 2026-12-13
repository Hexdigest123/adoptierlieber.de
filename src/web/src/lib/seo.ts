import { m } from "$lib/paraglide/messages";
import { monthlyHostingPrice } from "$lib/pricing";

/** Public origin used in canonical, Open Graph, and JSON-LD. */
export const SITE_ORIGIN = "https://adoptierlieber.de";
export const OG_IMAGE_PATH = "/og.png";
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;

const NOINDEX_ROUTES = new Set([
	"/profile",
	"/app",
	"/admin",
	"/shelter",
	"/invite",
	"/logout",
	"/verify",
	"/forgot-password",
	"/reset-password",
	"/delete-account",
	"/mfa/setup",
	"/impressum",
	"/datenschutz",
]);

type PageData = Record<string, unknown>;

type PageMeta = {
	title: (data: PageData) => string;
	description: () => string;
};

/** Name of the animal a page is about, from its load data. */
function animalName(data: PageData): string | null {
	const animal = data.animal as { name?: unknown } | undefined;
	const thread = data.thread as { animal_name?: unknown } | undefined;
	const name = animal?.name ?? thread?.animal_name;
	return typeof name === "string" && name.trim() ? name : null;
}

const pages: Record<string, PageMeta> = {
	"/": {
		title: () => m.meta_home_title(),
		description: () => m.meta_home_description({ price: monthlyHostingPrice() }),
	},
	"/pricing": {
		title: () => m.meta_pricing_title(),
		description: () => m.meta_pricing_description({ price: monthlyHostingPrice() }),
	},
	"/login": {
		title: () => m.meta_login_title(),
		description: () => m.meta_login_description(),
	},
	"/mfa/setup": {
		title: () => m.meta_mfa_setup_title(),
		description: () => m.meta_mfa_setup_description(),
	},
	"/register": {
		title: () => m.meta_register_title(),
		description: () => m.meta_register_description(),
	},
	"/impressum": {
		title: () => m.meta_impressum_title(),
		description: () => m.meta_impressum_description(),
	},
	"/datenschutz": {
		title: () => m.meta_datenschutz_title(),
		description: () => m.meta_datenschutz_description(),
	},
	"/profile": {
		title: () => m.meta_profile_title(),
		description: () => m.meta_profile_description(),
	},
	"/app": {
		title: () => m.meta_app_title(),
		description: () => m.meta_app_description(),
	},
	"/app/catalog": {
		title: () => m.meta_app_catalog_title(),
		description: () => m.meta_app_description(),
	},
	"/app/likes": {
		title: () => m.meta_app_saved_title(),
		description: () => m.meta_app_description(),
	},
	"/app/search": {
		title: () => m.meta_app_search_title(),
		description: () => m.meta_app_description(),
	},
	"/app/messages": {
		title: () => m.meta_app_messages_title(),
		description: () => m.meta_app_description(),
	},
	"/app/animals/[id]": {
		title: (data) => {
			const name = animalName(data);
			return name ? m.meta_app_animal_title({ name }) : m.meta_app_title();
		},
		description: () => m.meta_app_description(),
	},
	"/app/messages/[id]": {
		title: (data) => {
			const name = animalName(data);
			return name ? m.meta_app_thread_title({ name }) : m.meta_app_messages_title();
		},
		description: () => m.meta_app_description(),
	},
	"/verify": {
		title: () => m.meta_verify_title(),
		description: () => m.meta_verify_description(),
	},
	"/forgot-password": {
		title: () => m.meta_forgot_title(),
		description: () => m.meta_forgot_description(),
	},
	"/reset-password": {
		title: () => m.meta_reset_title(),
		description: () => m.meta_reset_description(),
	},
	"/delete-account": {
		title: () => m.meta_delete_account_title(),
		description: () => m.meta_delete_account_description(),
	},
	"/admin": {
		title: () => m.meta_admin_title(),
		description: () => m.meta_admin_description(),
	},
	"/shelter": {
		title: () => m.meta_shelter_title(),
		description: () => m.meta_shelter_description(),
	},
	"/invite": {
		title: () => m.meta_invite_title(),
		description: () => m.meta_invite_description(),
	},
};

export type Seo = {
	title: string;
	description: string;
	robots: string;
	canonical: string;
	image: string;
};

export function canonicalUrl(pathname: string): string {
	const path = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
	return `${SITE_ORIGIN}${path}`;
}

/**
 * `errorStatus` is set only while SvelteKit renders an error page (`page.error`),
 * not for form actions that return `fail(4xx)`.
 */
export function seoForRoute(
	routeId: string | null,
	pathname: string,
	errorStatus: number | null = null,
	data: PageData = {},
): Seo {
	const canonical = canonicalUrl(pathname);
	const image = `${SITE_ORIGIN}${OG_IMAGE_PATH}`;

	if (errorStatus != null) {
		return {
			title: errorStatus === 404 ? m.meta_error_title() : m.meta_error_generic_title(),
			description: m.meta_error_description(),
			robots: "noindex, nofollow",
			canonical,
			image,
		};
	}

	const pageKey = routeId
		? pages[routeId]
			? routeId
			: (["/admin", "/invite", "/app", "/shelter"].find(
					(prefix) => routeId === prefix || routeId.startsWith(`${prefix}/`),
				) ?? routeId)
		: null;
	const page = (pageKey && pages[pageKey]) || pages["/"];
	const noindex =
		Boolean(pageKey && NOINDEX_ROUTES.has(pageKey)) ||
		Boolean(
			routeId &&
			(routeId.startsWith("/admin") ||
				routeId.startsWith("/invite") ||
				routeId.startsWith("/app") ||
				routeId.startsWith("/mfa")),
		);

	return {
		title: page.title(data),
		description: page.description(),
		robots: noindex ? "noindex, nofollow" : "index, follow",
		canonical,
		image,
	};
}

/**
 * JSON-LD script tag for `{@html}`. `<` is escaped so the payload cannot close the tag;
 * built here because a literal script tag in markup breaks the Svelte ESLint parser.
 */
export function jsonLdScript(payload: unknown): string {
	const json = JSON.stringify(payload).replaceAll("<", "\\u003c");
	return `<script type="application/ld+json">${json}</script>`;
}

export function jsonLd(seo: Seo, locale: string): string {
	return jsonLdScript({
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "Organization",
				"@id": `${SITE_ORIGIN}/#organization`,
				name: "Adoptier Lieber",
				legalName: "Merckel & Witzdam GbR",
				url: SITE_ORIGIN,
				logo: {
					"@type": "ImageObject",
					url: `${SITE_ORIGIN}/apple-touch-icon.png`,
					width: 180,
					height: 180,
				},
				email: "pierre@adoptierlieber.de",
				telephone: "+49-175-9521503",
				sameAs: ["https://x.com/h3xdigest", "https://merckel.dev"],
				address: {
					"@type": "PostalAddress",
					streetAddress: "Im Winkel 23",
					postalCode: "45896",
					addressLocality: "Gelsenkirchen",
					addressCountry: "DE",
				},
			},
			{
				"@type": "WebSite",
				"@id": `${SITE_ORIGIN}/#website`,
				url: SITE_ORIGIN,
				name: "Adoptier Lieber",
				description: pages["/"].description(),
				inLanguage: ["de", "en"],
				publisher: { "@id": `${SITE_ORIGIN}/#organization` },
			},
			{
				"@type": "WebPage",
				"@id": `${seo.canonical}#webpage`,
				url: seo.canonical,
				name: seo.title,
				description: seo.description,
				inLanguage: locale,
				isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
				about: { "@id": `${SITE_ORIGIN}/#organization` },
				primaryImageOfPage: {
					"@type": "ImageObject",
					url: seo.image,
					width: OG_IMAGE_WIDTH,
					height: OG_IMAGE_HEIGHT,
				},
			},
		],
	});
}
