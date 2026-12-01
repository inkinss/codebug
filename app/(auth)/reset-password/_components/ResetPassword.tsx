import { ResetPasswordForm } from './ResetPasswordForm';

export const ResetPassword = () => {
	return (
		<div className="flex flex-col items-center justify-center flex-1">
			<section className="flex flex-col w-2/3">
				<span className="text-span text-sm">ESTO TOMARA UN MOMENTO</span>
				<h1 className="font-bold text-2xl">Cambio de Contraseña</h1>
				<span className="text-light">
					Ingresa tu nueva contraseña y confirma el cambio.
				</span>
			</section>
			<ResetPasswordForm />
		</div>
	);
};
