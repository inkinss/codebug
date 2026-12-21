export const sections = [
	{ id: '1', name: 'Frontend', slug: 'frontend' },
	{ id: '2', name: 'Backend', slug: 'backend' },
	{ id: '3', name: 'DevOps', slug: 'devops' },
];

export const popularTags = [
	{ id: '1', name: 'react', count: 42 },
	{ id: '2', name: 'nextjs', count: 31 },
	{ id: '3', name: 'prisma', count: 18 },
];

export const posts = Array.from({ length: 8 }, (_, i) => ({
	id: String(i + 1),
	link: 'articulos/frontend/nextjs',
	title: `Post de ejemplo número ${i + 1}`,
	excerpt: 'Un resumen corto del post para ver cómo se ve la card…',
	author: { username: `usuario+1` },
	section: sections[i % sections.length],
	tags: popularTags.slice(0, 2),
	reactions: 12 + i,
	comments: 3 + i,
	publishedAt: new Date(),
}));
