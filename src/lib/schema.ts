import {
	childLink,
	onlineLink,
	postalAddress,
	serviceMenuLinks,
	services,
} from "../data/site";

/**
 * JSON-LD `Service` node for a service page. Name and price come from
 * `data/site.ts`; a service without a confirmed price gets no offer.
 */
export function serviceSchema(href: string, description: string, site: URL) {
	const link = serviceMenuLinks.find((item) => item.href === href);
	if (!link) throw new Error(`Unknown service "${href}"`);
	const home = new URL("/", site).href;
	const url = new URL(href, site).href;
	// Child and teen sessions are individual therapy, so they share its price.
	const priceHref =
		href === childLink.href ? "/servicios/terapia-individual/" : href;
	const price = services
		.find((item) => item.href === priceHref)
		?.price.match(/^(\d+) €$/)?.[1];
	return {
		"@type": "Service",
		"@id": `${url}#servicio`,
		name: link.name,
		serviceType: "Psicoterapia",
		description,
		url,
		inLanguage: "es-ES",
		provider: { "@id": `${home}#consulta` },
		// Online sessions happen by video call, so they are not tied to the city.
		...(href === onlineLink.href
			? {
					availableChannel: {
						"@type": "ServiceChannel",
						name: "Videollamada",
					},
				}
			: {
					areaServed: { "@type": "City", name: postalAddress.addressLocality },
				}),
		...(price && {
			offers: {
				"@type": "Offer",
				price,
				priceCurrency: "EUR",
				url: new URL("/tarifas/", site).href,
			},
		}),
	};
}
