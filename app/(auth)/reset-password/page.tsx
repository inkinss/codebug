import { Suspense } from 'react';
import { ResetPassword } from './_components/ResetPassword';
import { ResetPasswordHero } from './_components/ResetPasswordHero';

const page = () => {
	return (
		<>
			<ResetPasswordHero />
			<Suspense
				fallback={
					<div className="flex flex-col items-center justify-center flex-1">
						Cargando...
					</div>
				}
			>
				<ResetPassword />
			</Suspense>
		</>
	);
};

export default page;
