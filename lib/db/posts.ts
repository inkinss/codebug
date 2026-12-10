import { PostStatus } from '../generated/prisma/enums';
import { prisma } from './index';

export async function getLatestPublishedPosts(limit = 10) {
	return prisma.post.findMany({
		where: {
			status: PostStatus.PUBLISHED,
			publishedAt: { not: null },
		},
		orderBy: { publishedAt: 'desc' },
		take: limit,
		select: {
			id: true,
			title: true,
			slug: true,
			excerpt: true,
			readingTimeMinutes: true,
			viewCount: true,
			author: {
				select: {
					name: true,
					image: true,
				},
			},
			section: {
				select: {
					slug: true,
				},
			},
			tags: {
				select: {
					tag: {
						select: {
							id: true,
							name: true,
						},
					},
				},
			},
		},
	});
}
