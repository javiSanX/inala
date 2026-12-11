// Contact events for Google Analytics. Each click on a contact link sends a
// named GA4 event through gtag; Consent Mode keeps Analytics cookieless until
// the visitor accepts, and without a measurement ID gtag is never loaded, so the
// call is queued and dropped. No personal data and no service choice are sent:
// only which channel was used.
const channels: [test: (href: string) => boolean, event: string][] = [
	[(href) => href.startsWith("https://wa.me/"), "whatsapp_click"],
	[(href) => href.startsWith("tel:"), "phone_click"],
	[(href) => href.startsWith("mailto:"), "email_click"],
	[(href) => href.startsWith("https://maps.google.com/"), "directions_click"],
];

export function track(event: string) {
	window.gtag?.("event", event);
}

document.addEventListener("click", (event) => {
	const link = (event.target as Element).closest<HTMLAnchorElement>("a[href]");
	if (!link) return;
	const href = link.getAttribute("href") ?? "";
	const match = channels.find(([test]) => test(href));
	if (match) track(match[1]);
});
