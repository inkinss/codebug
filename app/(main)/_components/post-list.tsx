import PostCard from '@/app/_components/post-card/post-card';
import { getLatestPublishedPosts } from '@/lib/db/posts';

export async function PostList() {
	const posts = await getLatestPublishedPosts();

	if (posts.length === 0) {
		return (
			<p className="text-sm text-muted-foreground">
				No hay artículos publicados todavía.
			</p>
		);
	}

	return (
		<div className="flex flex-col md:flex-row w-full flex-wrap gap-5 mt-10">
			{posts.map((post) => (
				<PostCard
					key={post.id}
					author={post.author}
					excerpt={post.excerpt ?? ''}
					readingTimeMinutes={post.readingTimeMinutes}
					tags={post.tags.map(({ tag }) => ({ id: tag.id, name: tag.name }))}
					title={post.title}
					url={`/${post.section.slug}/${post.slug}`}
					viewCount={post.viewCount}
				/>
			))}
		</div>
	);
}
