import { ForgotPassword } from './_components/ForgotPassword';
import { ForgotPasswordHero } from './_components/ForgotPasswordHero';

const page = () => {
	return (
		<>
			<ForgotPasswordHero />
			<ForgotPassword />
		</>
	);
};

export default page;
