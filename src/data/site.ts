import logoImage from "../assets/brand/logo.webp";
import type { IconName } from "../components/ui/icons";

export const logo = logoImage;
// Stable public URL of the same logo, for structured data.
export const logoUrl = "/logo-light.webp";
export const siteName = "INALA Centro de Psicoterapia";
// Other names people use for the practice (search queries, page titles):
// schema `alternateName`, so the brand search resolves to this site.
export const siteAlternateNames = ["INALA Psicoterapia", "Inala"];

export const contactHref = "/contacto/";
export const email = "hola@inala.es";
export const instagramUrl = "https://www.instagram.com/inala_psicoterapia/";
// Google Business Profile of the practice (stable CID link): map link and
// schema `sameAs`/`hasMap`. Hours match this listing; the address follows the
// health authorisation (Resolución 857/2025).
export const googleBusinessUrl =
	"https://maps.google.com/?cid=8408552270441370446";
// Review form of the same profile («Pedir reseñas» link in the GBP panel).
// Shared through the short link /resena/ (redirect in astro.config.mjs and
// vercel.json), which is also what the printed QR encodes.
export const googleReviewUrl = "https://g.page/r/CU5T9lK9LbF0EBM/review";
export const therapistName = "María Sánchez";
// María's Doctoralia profile (her own listing): schema `sameAs` on the Person.
// Kept without the tracking/filter fragment Doctoralia appends to shared links.
export const doctoraliaUrl =
	"https://www.doctoralia.es/perfil/maria-sanchez-cobos";
// As written in the Colegio register (see licenseRegistryUrl).
export const licenseNumber = "N-02300";
// María's entry in the public register of the Colegio Oficial de la Psicología
// de Navarra (the search URL returns only her record).
export const licenseRegistryUrl =
	"https://www.colpsinavarra.org/es/ventanilla-unica/consumidores-usuarios/registro-colegiados?field_nombre_value=maria&field_apellidos_value=sanchez+cobos";
// Navarra register of health centres (Resolución 857/2025, Dirección General
// de Salud). The resolution allows publishing its data.
export const healthCenterRegistry = "C03912";
export const address = "Calle María Lacunza 6, portal 4, local 4.1";
export const addressCity = "31011 Pamplona, España";
export const addressCenter = "Centro Yssana";
export const whatsappNumber = "+34 623 050 773";
export const whatsappUrl = "https://wa.me/34623050773";
export const phoneHref = `tel:${whatsappNumber.replaceAll(" ", "")}`;
// The same address split into fields, for structured data. The street stays
// plain (no centre name), as in the health authorisation.
export const postalAddress = {
	streetAddress: address,
	postalCode: "31011",
	addressLocality: "Pamplona",
	addressCountry: "ES",
};
// Coordinates of the practice, given by the owner from its Google Maps pin.
export const geo = {
	latitude: 42.80589973152236,
	longitude: -1.6246779537485916,
};

// Opening hours, as listed on the Google Business Profile. `spec` feeds the structured data.
interface OpeningHours {
	days: string;
	hours: string;
	spec: { dayOfWeek: string[]; opens: string; closes: string }[];
}

export const openingHours: OpeningHours[] = [
	{
		days: "Lunes a viernes",
		hours: "de 10:00 a 19:00 h",
		spec: [
			{
				dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
				opens: "10:00",
				closes: "19:00",
			},
		],
	},
	{ days: "Sábados y domingos", hours: "cerrado", spec: [] },
];

export const replyTime = "de 24 a 48 horas laborables";

// One label for the primary action everywhere: the contact form sends a
// request, it does not book a slot.
export const ctaLabel = "Solicitar primera cita";

export const crisisNotice =
	"Esta consulta no atiende urgencias. Si estás en crisis o piensas en hacerte daño, llama al 024 (gratuito, 24 horas) o al 112.";

export const navLinks = [
	{ name: "Servicios", href: "/servicios/" },
	{ name: "Cómo trabajo", href: "/nuestro-metodo/" },
	{ name: "Sobre mí", href: "/sobre-mi/" },
	{ name: "Tarifas", href: "/tarifas/" },
	{ name: "Blog", href: "/blog/" },
	{ name: "Contacto", href: "/contacto/" },
];

// Single source for services: services index, home, pricing and the contact
// form. Prices and durations come from main (60 min; 65 € individual,
// 75 € couple, 95 € family). Online is a modality available for every service, so
// it is not listed here; see `onlineLink`.
interface Service {
	name: string;
	href: string;
	icon: IconName;
	summary: string;
	price: string;
	duration: string;
}

export const services: Service[] = [
	{
		name: "Terapia Individual",
		href: "/servicios/terapia-individual/",
		icon: "person",
		summary:
			"Para adultos, adolescentes y niños que atraviesan ansiedad, desánimo, un duelo o un momento de cambio.",
		price: "65 €",
		duration: "60 minutos",
	},
	{
		name: "Terapia de Pareja",
		href: "/servicios/terapia-de-pareja/",
		icon: "favorite",
		summary:
			"Para parejas que quieren comunicarse mejor, salir de las discusiones que se repiten o tomar decisiones con calma.",
		price: "75 €",
		duration: "60 minutos",
	},
	{
		name: "Terapia Familiar",
		href: "/servicios/terapia-familiar/",
		icon: "diversity_1",
		summary:
			"Para familias con tensiones de convivencia, cambios de etapa, separaciones o pérdidas.",
		price: "95 €",
		duration: "60 minutos",
	},
	{
		name: "Psicología Perinatal y Crianza",
		href: "/servicios/psicologia-perinatal/",
		icon: "child_care",
		summary:
			"Para la infertilidad, el embarazo, el posparto y la crianza: miedos, tristeza, pérdida gestacional, cansancio, culpa o desacuerdos educativos.",
		price: "65 €",
		duration: "60 minutos",
	},
];

// Sessions with children and teenagers are individual therapy (same price),
// so the page is not in `services`; menus list it after the services.
// `summary` is the page's opening paragraph; the home lists it with the services.
export const childLink = {
	name: "Psicología infantil y adolescente",
	href: "/servicios/psicologia-infantil/",
	icon: "child_care" as IconName,
	summary:
		"Un espacio a la medida de niños y adolescentes, en mi consulta de Pamplona, para entender lo que les pasa y acompañarles contando con la familia durante todo el proceso.",
};

// Online is how the sessions happen, not a separate service: menus list it
// after the services and link to the page that explains how it works.
export const onlineLink = {
	name: "Terapia online",
	href: "/servicios/terapia-online/",
	icon: "videocam",
};

// The fear-of-flying talk is not a therapy service, but menus list it with them.
export const workshopLink = {
	name: "Taller de miedo a volar",
	href: "/taller-miedo-a-volar/",
	icon: "flight_takeoff",
};

export const serviceMenuLinks = [
	...services,
	childLink,
	onlineLink,
	workshopLink,
];

// Training, most recent first, as María listed it. `school` also feeds the
// schema `alumniOf`; courses without a school are left out of it.
export const training: { title: string; school?: string; year: number }[] = [
	{ title: "Curso de intervención con IFS para trauma", year: 2026 },
	{ title: "Curso práctico de intervención en autoestima", year: 2026 },
	{ title: "Máster en Salud Mental Perinatal", school: "IESMP", year: 2026 },
	{
		title: "Máster en Psicología General Sanitaria",
		school: "Universidad Isabel I",
		year: 2024,
	},
	{
		title: "Máster en Terapia Sistémica de Familia y Pareja",
		school: "AVAPSI",
		year: 2023,
	},
	{
		title: "Grado en Psicología, mención en Psicología Clínica",
		school: "UNED",
		year: 2021,
	},
	{
		title: "Ciencias Empresariales",
		school: "Universidad Pública de Navarra (UPNA)",
		year: 2013,
	},
];

export const legalLinks = [
	{
		name: "Aviso legal y cookies",
		href: "/aviso-legal-y-politica-de-cookies/",
	},
	{ name: "Política de privacidad", href: "/politica-de-privacidad/" },
];
