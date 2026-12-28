// app/_components/post-list/post-list-skeleton.tsx
import { PostCardSkeleton } from '@/app/_components/post-card/post-card-skeleton';

export function PostListSkeleton({ count = 3 }: { count?: number }) {
	return (
		<div className="flex flex-col md:flex-row md:flex-wrap gap-6 mt-10">
			{Array.from({ length: count }).map((_, i) => (
				<PostCardSkeleton key={i} />
			))}
		</div>
	);
}
