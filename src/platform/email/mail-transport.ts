import type SMTPTransport from 'nodemailer/lib/smtp-transport/index.js';

export const buildMailTransportOptions = (emailAddress: string | undefined, password: string | undefined) => {
	const transportOptions: SMTPTransport.Options = {
		host: process.env.MAIL_HOST || 'smtp-relay.brevo.com',
		port: Number(process.env.MAIL_PORT) || 587,
		secure: false,
		requireTLS: true,
		auth: {
			user: process.env.MAIL_USER || emailAddress,
			pass: password,
		},
	};

	return transportOptions;
};
