import { Suspense } from 'react';
import PostCard from '@/app/_components/post-card/post-card';
import { getLatestPublishedPosts } from '@/lib/db/posts';

const page = () => {
	return (
		<div>
			page
			<Suspense
				fallback={
					<p className="text-sm text-muted-foreground">Cargando artículos…</p>
				}
			>
				<PostList />
			</Suspense>
		</div>
	);
};

async function PostList() {
	const posts = await getLatestPublishedPosts();

	if (posts.length === 0) {
		return (
			<p className="text-sm text-muted-foreground">
				No hay artículos publicados todavía.
			</p>
		);
	}

	return (
		<div className="flex flex-col md:flex-row gap-6 mt-10">
			{posts.map((post) => (
				<PostCard
					key={post.id}
					author={post.author}
					excerpt={post.excerpt ?? ''}
					readingTimeMinutes={post.readingTimeMinutes}
					tags={post.tags.map(({ tag }) => ({
						id: tag.id,
						name: tag.name,
					}))}
					title={post.title}
					url={`${post.section.slug}/${post.slug}`}
					viewCount={post.viewCount}
				/>
			))}
		</div>
	);
}

export default page;
