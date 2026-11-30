import { authClient } from '../auth-client';

type SignInProps = {
	email: string;
	password: string;
};

export const signInWithEmail = async ({ email, password }: SignInProps) => {
	const { data, error } = await authClient.signIn.email({
		email: email, // required, The email address of the user.
		password: password, // required, The password of the user. It should be at least 8 characters long and max 128 by default.
		rememberMe: true, // If false, the user will be signed out when the browser is closed. (optional) (default: true)
	});
	if (error)
		return { ok: false as const, message: 'verifica tu correo y contraseña' };
	return data;
};
