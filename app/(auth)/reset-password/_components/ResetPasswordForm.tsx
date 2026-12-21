'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { type SubmitHandler, useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { authClient } from '@/lib/auth-client';
import AuthInput from '../../_components/AuthInput';
import { resetPasswordSchema } from '../../schema';

type FormValue = {
	password: string;
	confirmPassword: string;
};

export const ResetPasswordForm = () => {
	const router = useRouter();
	const searchParams = useSearchParams();
	const token = searchParams.get('token');
	const [errorMessage, setErrorMessage] = useState<string | null>(null);

	const {
		register,
		handleSubmit,
		formState: { errors, isSubmitting },
	} = useForm<FormValue>({
		defaultValues: { password: '', confirmPassword: '' },
		resolver: zodResolver(resetPasswordSchema),
	});

	if (!token || searchParams.get('error')) {
		return (
			<p className="text-sm text-red-500">
				el enlace no es válido o ya venció.{' '}
				<Link href="/forgot-password" className="underline">
					solicita uno nuevo
				</Link>
			</p>
		);
	}

	const onSubmit: SubmitHandler<FormValue> = async (values) => {
		setErrorMessage(null);

		const { error } = await authClient.resetPassword({
			newPassword: values.password,
			token,
		});

		if (error) {
			setErrorMessage(error.message ?? 'no se pudo cambiar la contraseña');
			return;
		}

		router.push('/sign-in');
	};

	return (
		<form
			className="flex flex-col gap-4 w-full md:w-2/3 mt-4"
			onSubmit={handleSubmit(onSubmit)}
		>
			<AuthInput
				id="password"
				label="nueva contraseña"
				type="password"
				placeholder="********"
				error={errors.password?.message}
				{...register('password')}
			/>
			<AuthInput
				id="confirmPassword"
				label="confirmar contraseña"
				type="password"
				placeholder="********"
				error={errors.confirmPassword?.message}
				{...register('confirmPassword')}
			/>
			{errorMessage && <p className="text-sm text-red-500">{errorMessage}</p>}
			<Button
				type="submit"
				disabled={isSubmitting}
				className="bg-span text-background mt-3 hover:bg-white"
			>
				{isSubmitting ? 'guardando...' : 'cambiar contraseña'}
			</Button>
		</form>
	);
};
