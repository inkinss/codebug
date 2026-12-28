// app/_components/post-card/post-card-skeleton.tsx
'use client';
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

export function PostCardSkeleton() {
	return (
		<SkeletonTheme baseColor="#2a2a2a" highlightColor="#3a3a3a">
			<div className="flex flex-col w-full  md:w-[48%] bg-cardPost1">
				{/* Header */}
				<header className="border flex justify-between items-center py-2 px-4">
					<Skeleton width={220} height={16} />
					<Skeleton width={28} height={28} />
				</header>

				{/* Body */}
				<section className="relative flex flex-col px-1 py-1 border-l border-r border-b">
					<div className="bg-[rgb(155,178,255)]/30 absolute h-1 w-2/3 top-0 left-0" />
					<div className="mb-1">
						<Skeleton height={20} width="70%" borderRadius={0} />
					</div>
					<Skeleton count={2} height={14} borderRadius={0} />
					<div className="mt-3 gap-4 flex">
						<Skeleton width={64} height={22} borderRadius={0} />
						<Skeleton width={64} height={22} borderRadius={0} />
						<Skeleton width={64} height={22} borderRadius={0} />
					</div>
				</section>

				{/* Footer */}
				<section className="flex border-l border-r border-b">
					<div className="flex-1 px-3 py-2 flex items-center gap-3">
						<Skeleton width={32} height={32} borderRadius={0} />
						<Skeleton width={110} height={14} borderRadius={0} />
					</div>
					<div className="flex gap-2 px-3 items-center border-l">
						<Skeleton width={16} height={16} borderRadius={0} />
						<Skeleton width={32} height={12} borderRadius={0} />
					</div>
					<div className="flex gap-2 px-3 items-center border-l">
						<Skeleton width={16} height={16} borderRadius={0} />
						<Skeleton width={28} height={12} borderRadius={0} />
					</div>
				</section>
			</div>
		</SkeletonTheme>
	);
}
