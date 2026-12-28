import { prisma } from './index';

export type CategoryTag = {
	id: string;
	name: string;
	slug: string;
};

export type CategoryWithTags = {
	id: string;
	name: string;
	slug: string;
	tags: CategoryTag[];
};

export async function getCategoriesWithTags(): Promise<CategoryWithTags[]> {
	const [sections, postTags] = await Promise.all([
		prisma.section.findMany({
			orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }],
			select: { id: true, name: true, slug: true },
		}),
		prisma.postTag.findMany({
			select: {
				post: { select: { sectionId: true } },
				tag: { select: { id: true, name: true, slug: true } },
			},
		}),
	]);

	const tagsBySection = new Map<string, Map<string, CategoryTag>>();

	for (const { post, tag } of postTags) {
		const sectionTags = tagsBySection.get(post.sectionId) ?? new Map();
		sectionTags.set(tag.id, tag);
		tagsBySection.set(post.sectionId, sectionTags);
	}

	return sections.map((section) => ({
		...section,
		tags: Array.from(tagsBySection.get(section.id)?.values() ?? []).sort(
			(a, b) => a.name.localeCompare(b.name),
		),
	}));
}
