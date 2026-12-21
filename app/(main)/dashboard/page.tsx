// app/page.tsx
import { Suspense } from 'react';
import { PostList } from '../_components/post-list';
import { PostListSkeleton } from '../_components/post-list-skeleton';

export default function Page() {
	return (
		<div>
			<Suspense fallback={<PostListSkeleton />}>
				<PostList />
			</Suspense>
		</div>
	);
}
