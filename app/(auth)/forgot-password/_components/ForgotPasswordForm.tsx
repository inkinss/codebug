'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useState } from 'react';
import { type SubmitHandler, useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { authClient } from '@/lib/auth-client';
import AuthInput from '../../_components/AuthInput';
import { forgotPasswordSchema } from '../../schema';

type FormValue = {
	email: string;
};

type Status = {
	type: 'success' | 'error';
	message: string;
};

export const ForgotPasswordForm = () => {
	const {
		register,
		handleSubmit,
		formState: { errors, isSubmitting },
	} = useForm<FormValue>({
		defaultValues: { email: '' },
		resolver: zodResolver(forgotPasswordSchema),
	});

	const [status, setStatus] = useState<Status | null>(null);

	const onSubmit: SubmitHandler<FormValue> = async (values) => {
		setStatus(null);

		const { error } = await authClient.requestPasswordReset({
			email: values.email,
			redirectTo: '/reset-password',
		});

		if (error) {
			setStatus({
				type: 'error',
				message: error.message ?? 'no se pudo enviar el correo',
			});
			return;
		}

		setStatus({
			type: 'success',
			message:
				'te enviamos un correo con las instrucciones para restablecer tu contraseña',
		});
	};

	return (
		<form
			className="flex flex-col gap-4 w-full md:w-2/3 mt-4"
			onSubmit={handleSubmit(onSubmit)}
		>
			<AuthInput
				id="email"
				label="correo de recuperación"
				type="email"
				placeholder="email@gmail.com"
				error={errors.email?.message}
				{...register('email')}
			/>
			{status && (
				<p
					className={`text-sm ${status.type === 'success' ? 'text-green-500' : 'text-red-500'}`}
				>
					{status.message}
				</p>
			)}
			<Button
				type="submit"
				disabled={isSubmitting}
				className="bg-span text-background mt-3 hover:bg-white"
			>
				{isSubmitting ? 'enviando...' : 'enviar enlace'}
			</Button>
			<Link
				href="/sign-in"
				className="text-sm text-span text-center hover:underline"
			>
				volver a iniciar sesión
			</Link>
		</form>
	);
};
