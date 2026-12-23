import { getCollection } from "astro:content";
import type { APIRoute } from "astro";
import {
	address,
	addressCity,
	childLink,
	crisisNotice,
	email,
	legalLinks,
	licenseNumber,
	onlineLink,
	openingHours,
	services,
	siteName,
	therapistName,
	whatsappNumber,
	workshopLink,
} from "../data/site";

// llms.txt (https://llmstxt.org): a Markdown map of the site for language
// models. Built from the same data as the pages; the page summaries are their
// meta descriptions, so keep them in sync when a description changes.

const pages = [
	{
		name: "Sobre mí",
		href: "/sobre-mi/",
		text: "María Sánchez, psicóloga general sanitaria con formación en terapia familiar y de pareja y en salud mental perinatal. En Pamplona y online.",
	},
	{
		name: "Cómo trabajo",
		href: "/nuestro-metodo/",
		text: "Un enfoque cercano, integrador y basado en la evidencia: qué esperar de la primera sesión y cómo avanza el proceso, en Pamplona y online.",
	},
	{
		name: "Tarifas",
		href: "/tarifas/",
		text: "Terapia individual 65 €, de pareja 75 € y familiar 95 €. Sesiones de 60 minutos en Pamplona u online por videollamada, sin cuotas ni permanencias.",
	},
	{
		name: "Contacto",
		href: "/contacto/",
		text: `Contacta con ${therapistName}, psicóloga general sanitaria en Pamplona. Solicita tu primera cita, presencial u online, por formulario, email o WhatsApp.`,
	},
];

const extraServices = [
	{
		...childLink,
		text: "Psicología infantil y para adolescentes en Pamplona: con los más pequeños, a través del juego y contando con los padres. Sesiones de 60 minutos.",
	},
	{
		...onlineLink,
		text: "Terapia psicológica online por videollamada segura con María Sánchez, psicóloga general sanitaria. Combinable con la consulta presencial en Pamplona.",
	},
	{
		...workshopLink,
		text: "Charla presencial en Pamplona, en grupo pequeño, con una psicóloga y un piloto comercial: entender el miedo a volar, herramientas y dudas técnicas del vuelo.",
	},
];

export const GET: APIRoute = async ({ site }) => {
	const url = (path: string) => new URL(path, site).href;
	const link = (name: string, href: string, text: string) =>
		`- [${name}](${url(href)}): ${text}`;

	const posts = (await getCollection("blog")).sort(
		(a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
	);

	const hours = openingHours.map((h) => `${h.days}, ${h.hours}`).join("; ");

	const body = `# ${siteName}

> Terapia psicológica para adultos, parejas y familias en Pamplona y online, con ${therapistName}, psicóloga general sanitaria (Nº col. ${licenseNumber}).

- Dirección: ${address}, ${addressCity}
- Horario: ${hours}
- Email: ${email}
- WhatsApp: ${whatsappNumber}
- ${crisisNotice}

## Servicios

${services.map((s) => link(s.name, s.href, `${s.summary} Sesiones de ${s.duration}, ${s.price}.`)).join("\n")}
${extraServices.map((s) => link(s.name, s.href, s.text)).join("\n")}

## Páginas

${pages.map((p) => link(p.name, p.href, p.text)).join("\n")}

## Blog

${posts.map((p) => link(p.data.title, `/blog/${p.id}/`, p.data.description)).join("\n")}

## Optional

${legalLinks.map((l) => `- [${l.name}](${url(l.href)})`).join("\n")}
`;

	return new Response(body, {
		headers: { "Content-Type": "text/markdown; charset=utf-8" },
	});
};
