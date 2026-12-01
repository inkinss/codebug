import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendEmail({
	id,
	to,
	subject,
	variables,
}: {
	id: string;
	to: string;
	subject: string;
	variables: Record<string, string | number>;
}) {
	const { error } = await resend.emails.send({
		from: process.env.EMAIL_FROM || '',
		to,
		subject,
		template: {
			id,
			variables,
		},
	});

	if (error) console.error('Error al enviar correo:', error);
}
