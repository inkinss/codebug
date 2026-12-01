import { betterAuth } from 'better-auth';
import { prismaAdapter } from 'better-auth/adapters/prisma';
import { nextCookies } from 'better-auth/next-js';
import { username } from 'better-auth/plugins';
import { after } from 'next/server';
import { prisma } from './db';
import { sendEmail } from './email';

export const auth = betterAuth({
	database: prismaAdapter(prisma, {
		provider: 'postgresql', // or "mysql", "sqlite", ...etc
	}),
	emailAndPassword: {
		requireEmailVerification: true,
		resetPasswordTokenExpiresIn: 15 * 60,
		enabled: true,
		sendResetPassword: async ({ user, url }) => {
			await sendEmail({
				id: 'codebug-reset',
				to: user.email,
				subject: 'codebug - Restablecer contraseña',
				variables: {
					RESET_URL: url,
				},
			});
		},
	},
	emailVerification: {
		sendOnSignUp: true,
		expiresIn: 15 * 60,
		autoSignInAfterVerification: true,
		sendVerificationEmail: async ({ user, url }) => {
			await sendEmail({
				id: 'codebug-verify',
				to: user.email,
				subject: 'codebug - Verificación de correo electrónico',
				variables: {
					RESET_URL: url,
				},
			});
		},
	},
	advanced: {
		backgroundTasks: { handler: (promise) => after(promise) },
	},
	socialProviders: {
		github: {
			clientId: process.env.GITHUB_CLIENT_ID as string,
			clientSecret: process.env.GITHUB_CLIENT_SECRET as string,
		},
		google: {
			clientId: process.env.GOOGLE_CLIENT_ID as string,
			clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
		},
	},
	plugins: [username(), nextCookies()],
});
