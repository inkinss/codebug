import { prisma } from './index';

// Detalle de un post por slug: incluye autor, sección y tags.
export const getPostUnique = (slug: string) => {
	return prisma.post.findUnique({
		where: {
			slug: slug,
		},
		include: {
			author: {
				select: {
					id: true,
					name: true,
					image: true,
					username: true,
				},
			},
			section: {
				select: {
					id: true,
					name: true,
					slug: true,
				},
			},
			tags: {
				select: {
					tag: {
						select: {
							id: true,
							name: true,
							slug: true,
						},
					},
				},
			},
		},
	});
};
