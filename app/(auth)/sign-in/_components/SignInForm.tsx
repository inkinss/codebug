'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { type SubmitHandler, useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { authClient } from '@/lib/auth-client';
import AuthInput from '../../_components/AuthInput';
import { signInSchema } from '../../schema';

type FormValue = {
	email: string;
	password: string;
};

export const SignInForm = () => {
	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<FormValue>({
		defaultValues: { email: '', password: '' },
		resolver: zodResolver(signInSchema),
	});

	const onSubmit: SubmitHandler<FormValue> = async (values) => {
		await authClient.signIn.email({
			email: values.email,
			password: values.password,
			callbackURL: '/dashboard',
		});
	};

	return (
		<form
			className="flex flex-col gap-4 w-full md:w-2/3 mt-4"
			onSubmit={handleSubmit(onSubmit)}
		>
			<AuthInput
				id="email"
				label="correo electronico"
				type="text"
				placeholder="email@gmail.com"
				error={errors.email?.message}
				{...register('email')}
			/>
			<AuthInput
				id="password"
				label="contraseña"
				type="password"
				placeholder="********"
				error={errors.password?.message}
				{...register('password')}
			/>
			<Button
				type="submit"
				className="bg-span text-background mt-3 hover:bg-white"
			>
				iniciar sesión
			</Button>
			<Link
				href="/forgot-password"
				className="text-sm text-span text-center hover:underline"
			>
				¿olvidaste tu contraseña?
			</Link>
		</form>
	);
};
