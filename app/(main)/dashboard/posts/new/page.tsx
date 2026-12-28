import { getCategoriesWithTags } from '@/lib/db/categories';
import NewPostForm from './_components/NewPostForm';

// next.config.ts usa cacheComponents: true; sin esto, una consulta a la DB
// directamente en el page bloquea el prerender.
export const instant = false;

const Page = async () => {
	const categories = await getCategoriesWithTags();

	return (
		<section className="mt-5 w-full max-w-4xl pb-10">
			<NewPostForm categories={categories} />
		</section>
	);
};

export default Page;
