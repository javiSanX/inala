import nodemailer from "nodemailer";
import {
	address,
	addressCenter,
	addressCity,
	crisisNotice,
	email as inbox,
	licenseNumber,
	openingHours,
	replyTime,
	siteName,
	therapistName,
	whatsappNumber,
	whatsappUrl,
} from "../data/site";

const siteUrl = "https://inala.es";

// Mail clients ignore CSS variables and <style> in many cases, so the
// confirmation uses inline styles. Values mirror the @theme tokens in global.css.
const brand = {
	paper: "#f6f9f8",
	mist: "#e9f4f1",
	line: "#d9e4e1",
	ink: "#15211f",
	inkMuted: "#3e4b49",
	inkSoft: "#5a6764",
	teal: "#24695b",
	cypress: "#173f3a",
	seafoam: "#7cc6c4",
	onDarkMuted: "#c6dcd7",
	white: "#ffffff",
	serif: "Georgia, 'Times New Roman', serif",
	sans: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif",
};

export interface ContactRequest {
	name: string;
	email: string;
	phone?: string;
	service: string;
	modality: string;
	slot?: string;
	message?: string;
}

// Same SMTP account as the live site (main): DonDominio mailbox hola@inala.es.
// The password is a server-only env var set in Vercel.
function createTransport() {
	return nodemailer.createTransport({
		host: "mail.dondominio.com",
		port: 587,
		secure: false,
		auth: { user: inbox, pass: import.meta.env.SMTP_PASSWORD },
		tls: { rejectUnauthorized: false },
	});
}

// Visitor input goes into HTML mail, so escape it.
function escapeHtml(value: string) {
	return value
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;")
		.replaceAll("'", "&#39;");
}

function fields(data: ContactRequest) {
	return [
		["Nombre", data.name],
		["Email", data.email],
		["Teléfono", data.phone || "-"],
		["Servicio", data.service],
		["Modalidad", data.modality],
		["Horario preferido", data.slot || "-"],
		["Mensaje", data.message || "-"],
		[
			"Fecha",
			new Date().toLocaleString("es-ES", { timeZone: "Europe/Madrid" }),
		],
	] as const;
}

// Escaped, with line breaks kept.
function toHtml(value: string) {
	return escapeHtml(value).replaceAll("\n", "<br>");
}

function firstName(name: string) {
	return name.trim().split(/\s+/)[0] ?? name;
}

// What the visitor asked for, echoed back so they can check it.
function summary(data: ContactRequest) {
	return [
		["Servicio", data.service],
		["Modalidad", data.modality],
		["Horario preferido", data.slot],
		["Teléfono", data.phone],
		["Tu mensaje", data.message],
	].filter((row): row is [string, string] => Boolean(row[1]));
}

const hours = openingHours
	.map((item) => `${item.days}, ${item.hours}`)
	.join(" · ");

function confirmationText(data: ContactRequest) {
	return [
		`Hola, ${firstName(data.name)}:`,
		"",
		"Gracias por escribirme. He recibido tu solicitud de primera cita.",
		`Te responderé personalmente en un plazo ${replyTime} para acordar día, hora y modalidad.`,
		"",
		"Resumen de tu solicitud",
		...summary(data).map(([label, value]) => `${label}: ${value}`),
		"",
		`Si quieres añadir o cambiar algo, responde a este correo o escríbeme por WhatsApp al ${whatsappNumber}.`,
		"",
		crisisNotice,
		"",
		"Un saludo,",
		therapistName,
		`Psicóloga general sanitaria · Nº col. ${licenseNumber}`,
		siteName,
		`${address}, ${addressCity} (${addressCenter})`,
		hours,
		siteUrl,
		"",
		`Recibes este correo porque has enviado el formulario de contacto de inala.es. Política de privacidad: ${siteUrl}/politica-de-privacidad/`,
	].join("\n");
}

function confirmationHtml(data: ContactRequest) {
	const p = `margin:0 0 16px;font-family:${brand.sans};font-size:16px;line-height:1.6;color:${brand.inkMuted};`;
	const rows = summary(data)
		.map(
			([label, value]) => `
				<tr>
					<td style="padding:10px 0;border-top:1px solid ${brand.line};font-family:${brand.sans};font-size:14px;line-height:1.5;color:${brand.inkSoft};width:38%;vertical-align:top;">${label}</td>
					<td style="padding:10px 0;border-top:1px solid ${brand.line};font-family:${brand.sans};font-size:14px;line-height:1.5;color:${brand.ink};vertical-align:top;">${toHtml(value)}</td>
				</tr>`,
		)
		.join("");

	return `<!DOCTYPE html>
<html lang="es">
<head>
	<meta charset="utf-8">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<meta name="color-scheme" content="light">
	<title>Solicitud recibida · ${siteName}</title>
</head>
<body style="margin:0;padding:0;background-color:${brand.paper};">
	<div style="display:none;max-height:0;overflow:hidden;opacity:0;">Te responderé en un plazo ${replyTime} para acordar día, hora y modalidad.</div>
	<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:${brand.paper};">
		<tr>
			<td align="center" style="padding:32px 16px;">
				<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;">
					<tr>
						<td style="padding:0 8px 20px;">
							<a href="${siteUrl}" style="text-decoration:none;">
								<span style="font-family:${brand.serif};font-size:26px;letter-spacing:0.08em;color:${brand.cypress};">INALA</span>
								<span style="font-family:${brand.sans};font-size:13px;letter-spacing:0.04em;color:${brand.inkSoft};">&nbsp;Centro de Psicoterapia</span>
							</a>
						</td>
					</tr>
					<tr>
						<td style="background-color:${brand.white};border:1px solid ${brand.line};border-radius:20px;padding:36px 32px;">
							<p style="margin:0 0 8px;font-family:${brand.sans};font-size:13px;letter-spacing:0.06em;text-transform:uppercase;color:${brand.teal};font-weight:600;">Solicitud recibida</p>
							<h1 style="margin:0 0 20px;font-family:${brand.serif};font-size:28px;line-height:1.2;font-weight:normal;color:${brand.ink};">Hola, ${escapeHtml(firstName(data.name))}:</h1>
							<p style="${p}">Gracias por escribirme. He recibido tu solicitud de primera cita.</p>
							<p style="${p}">Te responderé personalmente en un plazo <strong style="color:${brand.ink};">${replyTime}</strong> para acordar día, hora y modalidad.</p>

							<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:28px 0 8px;">
								<tr>
									<td colspan="2" style="padding:0 0 8px;font-family:${brand.serif};font-size:19px;color:${brand.ink};">Resumen de tu solicitud</td>
								</tr>${rows}
							</table>

							<p style="${p}margin-top:24px;">Si quieres añadir o cambiar algo, responde a este correo o escríbeme por <a href="${whatsappUrl}" style="color:${brand.teal};font-weight:600;">WhatsApp al ${whatsappNumber}</a>.</p>

							<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:8px 0 28px;">
								<tr>
									<td style="background-color:${brand.mist};border-radius:12px;padding:16px 18px;font-family:${brand.sans};font-size:14px;line-height:1.55;color:${brand.inkMuted};">${crisisNotice}</td>
								</tr>
							</table>

							<p style="margin:0 0 4px;font-family:${brand.sans};font-size:16px;line-height:1.6;color:${brand.inkMuted};">Un saludo,</p>
							<p style="margin:0;font-family:${brand.serif};font-size:20px;line-height:1.4;color:${brand.ink};">${therapistName}</p>
							<p style="margin:0;font-family:${brand.sans};font-size:14px;line-height:1.5;color:${brand.inkSoft};">Psicóloga general sanitaria · Nº col. ${licenseNumber}</p>
						</td>
					</tr>
					<tr><td style="height:12px;line-height:12px;font-size:0;">&nbsp;</td></tr>
					<tr>
						<td style="background-color:${brand.cypress};border-radius:20px;padding:24px 32px;">
							<p style="margin:0 0 6px;font-family:${brand.serif};font-size:17px;color:${brand.white};">${siteName}</p>
							<p style="margin:0;font-family:${brand.sans};font-size:14px;line-height:1.6;color:${brand.onDarkMuted};">${address}<br>${addressCity} · ${addressCenter}<br>${hours}</p>
							<p style="margin:12px 0 0;font-family:${brand.sans};font-size:14px;line-height:1.6;">
								<a href="${siteUrl}" style="color:${brand.seafoam};font-weight:600;text-decoration:none;">inala.es</a>
								<span style="color:${brand.onDarkMuted};">&nbsp;·&nbsp;</span>
								<a href="mailto:${inbox}" style="color:${brand.seafoam};font-weight:600;text-decoration:none;">${inbox}</a>
								<span style="color:${brand.onDarkMuted};">&nbsp;·&nbsp;</span>
								<a href="${whatsappUrl}" style="color:${brand.seafoam};font-weight:600;text-decoration:none;">${whatsappNumber}</a>
							</p>
						</td>
					</tr>
					<tr>
						<td style="padding:20px 8px 0;font-family:${brand.sans};font-size:12px;line-height:1.6;color:${brand.inkSoft};">
							Recibes este correo porque has enviado el formulario de contacto de inala.es. Tratamos tus datos según nuestra <a href="${siteUrl}/politica-de-privacidad/" style="color:${brand.inkSoft};">política de privacidad</a>.
						</td>
					</tr>
				</table>
			</td>
		</tr>
	</table>
</body>
</html>`;
}

export async function sendContactEmails(data: ContactRequest) {
	const transporter = createTransport();
	const rows = fields(data);

	await transporter.sendMail({
		from: inbox,
		to: inbox,
		replyTo: data.email,
		subject: `Solicitud de cita: ${data.service} - ${data.name}`,
		text: rows.map(([label, value]) => `${label}: ${value}`).join("\n"),
		html: `<h2>Nueva solicitud desde el formulario de contacto</h2>${rows
			.map(
				([label, value]) =>
					`<p><strong>${label}:</strong><br>${escapeHtml(value).replaceAll("\n", "<br>")}</p>`,
			)
			.join("")}`,
	});

	// Confirmation to the visitor, as on main. A failure here does not fail the request.
	try {
		await transporter.sendMail({
			from: { name: `${therapistName} · INALA`, address: inbox },
			to: data.email,
			replyTo: inbox,
			subject: `${firstName(data.name)}, he recibido tu solicitud de cita · INALA`,
			text: confirmationText(data),
			html: confirmationHtml(data),
		});
	} catch (error) {
		console.error("Contact confirmation email failed", error);
	}
}
