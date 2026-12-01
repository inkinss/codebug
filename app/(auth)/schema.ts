import { z } from 'zod';

export const signUpSchema = z.object({
	username: z
		.string()
		.min(3, {
			message: 'El nombre de usuario debe tener al menos 3 caracteres',
		})
		.max(20, {
			message: 'El nombre de usuario no puede tener más de 20 caracteres',
		}),
	email: z.email({ message: 'El correo electrónico no es válido' }),
	password: z
		.string()
		.min(8, { message: 'La contraseña debe tener al menos 8 caracteres' })
		.max(20, { message: 'La contraseña no puede tener más de 20 caracteres' }),
});

export type SignUpSchema = z.infer<typeof signUpSchema>;

export const signInSchema = z.object({
	email: z.email({ message: 'el correo no es válido' }),
	password: z
		.string()
		.min(8, { message: 'la contraseña debe tener 8 caracteres' }),
});

export type SignInSchema = z.infer<typeof signInSchema>;

export const forgotPasswordSchema = z.object({
	email: z.email({ message: 'el correo no es valido' }),
});

export type ForgotPasswordSchema = z.infer<typeof forgotPasswordSchema>;

export const resetPasswordSchema = z
	.object({
		password: z
			.string()
			.min(8, { message: 'la contraseña debe tener 8 caracteres' }),
		confirmPassword: z.string(),
	})
	.refine((data) => data.password === data.confirmPassword, {
		message: 'no coinciden las contraseñas',
		path: ['confirmPassword'],
	});
