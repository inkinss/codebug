import { ForgotPasswordForm } from './ForgotPasswordForm';

export const ForgotPassword = () => {
	return (
		<div className="flex flex-col items-center justify-center w-full flex-1">
			<div className="flex flex-col w-2/3">
				<span className="text-span text-sm">ESTO TOMARA UN MOMENTO</span>
				<h1 className="font-bold text-2xl">Recupera tu Contraseña</h1>
			</div>
			<ForgotPasswordForm />
		</div>
	);
};
