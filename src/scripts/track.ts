// Business events for Google Analytics (GA4, loaded with gtag in Layout).
// Consent Mode keeps Analytics cookieless until the visitor accepts, and
// without a measurement ID gtag is never loaded, so calls are queued and dropped.
// No personal data and no service choice are sent: only which channel or
// button was used and where it sits. The event list and how to read it in
// GA4 are in seo-plan-de-accion.md (section 2).

type Params = Record<string, string | number>;

export function track(event: string, params: Params = {}) {
	window.gtag?.("event", event, params);
}

/** A lead: someone used a channel that reaches the practice. Key event in GA4. */
export function trackLead(channel: "form" | "whatsapp" | "phone" | "email") {
	track("generate_lead", { lead_channel: channel });
}

const contactPath = "/contacto/";

const channels: [
	test: (href: string) => boolean,
	event: string,
	lead?: Parameters<typeof trackLead>[0],
][] = [
	[(href) => href.startsWith("https://wa.me/"), "whatsapp_click", "whatsapp"],
	[(href) => href.startsWith("tel:"), "phone_click", "phone"],
	[(href) => href.startsWith("mailto:"), "email_click", "email"],
	[(href) => href.startsWith("https://maps.google.com/"), "directions_click"],
];

/** Where a link sits on the page, so reports can compare header, body and footer CTAs. */
function locationOf(link: Element) {
	if (link.closest("header")) return "header";
	if (link.closest("footer")) return "footer";
	return "content";
}

document.addEventListener("click", (event) => {
	const link = (event.target as Element).closest<HTMLAnchorElement>("a[href]");
	if (!link) return;
	const href = link.getAttribute("href") ?? "";
	const location = locationOf(link);
	const match = channels.find(([test]) => test(href));
	if (match) {
		const [, name, lead] = match;
		track(name, { link_location: location });
		if (lead) trackLead(lead);
		return;
	}
	// Buttons and links that lead to the booking form («Solicitar primera cita»).
	const url = new URL(href, window.location.href);
	if (
		url.origin === window.location.origin &&
		url.pathname === contactPath &&
		window.location.pathname !== contactPath
	) {
		track("cta_click", {
			link_location: location,
			link_text: (link.textContent ?? "").trim().slice(0, 100),
		});
	}
});
