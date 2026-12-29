'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { requireUser } from '@/lib/auth/session';
import { prisma } from '@/lib/db';
import { PostStatus } from '@/lib/generated/prisma/enums';

const savePostSchema = z.object({
	title: z
		.string()
		.trim()
		.min(1, 'El título es obligatorio')
		.max(200, 'El título no puede superar los 200 caracteres'),
	sectionId: z.string().min(1, 'Selecciona una categoría'),
	tagIds: z.array(z.string()).max(3).default([]),
	content: z.string().default(''),
	status: z.enum(['DRAFT', 'PUBLISHED']),
	postId: z.string().optional(),
});

export type SavePostInput = z.input<typeof savePostSchema>;
export type SavePostResult =
	| { ok: true; postId: string }
	| { ok: false; error: string };

const slugify = (value: string) =>
	value
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '')
		.slice(0, 80) || 'articulo';

async function getUniqueSlug(title: string, excludePostId?: string) {
	const base = slugify(title);
	let candidate = base;
	let suffix = 2;

	while (
		await prisma.post.findFirst({
			where: {
				slug: candidate,
				...(excludePostId ? { id: { not: excludePostId } } : {}),
			},
			select: { id: true },
		})
	) {
		candidate = `${base}-${suffix++}`;
	}

	return candidate;
}

const getExcerpt = (content: string) =>
	content
		.replace(/[#*_`>[\]()]/g, ' ')
		.replace(/\s+/g, ' ')
		.trim()
		.slice(0, 160) || null;

const getReadingTimeMinutes = (content: string) => {
	const words = content.trim().split(/\s+/).filter(Boolean).length;
	return Math.max(1, Math.ceil(words / 200));
};

export async function savePost(input: SavePostInput): Promise<SavePostResult> {
	const parsed = savePostSchema.safeParse(input);
	if (!parsed.success) {
		return {
			ok: false,
			error: parsed.error.issues[0]?.message ?? 'Datos inválidos',
		};
	}

	const { title, sectionId, tagIds, content, status, postId } = parsed.data;
	const isPublished = status === 'PUBLISHED';

	if (isPublished && !content.trim()) {
		return { ok: false, error: 'Escribe el contenido antes de publicar' };
	}

	const user = await requireUser();

	const section = await prisma.section.findUnique({
		where: { id: sectionId },
		select: { id: true },
	});
	if (!section) {
		return { ok: false, error: 'La categoría seleccionada no existe' };
	}

	const uniqueTagIds = [...new Set(tagIds)];
	if (uniqueTagIds.length > 0) {
		const validTags = await prisma.postTag.findMany({
			where: {
				post: { sectionId },
				tagId: { in: uniqueTagIds },
			},
			distinct: ['tagId'],
			select: { tagId: true },
		});
		if (validTags.length !== uniqueTagIds.length) {
			return {
				ok: false,
				error: 'Alguna etiqueta no pertenece a la categoría',
			};
		}
	}

	const postData = {
		title,
		sectionId,
		slug: await getUniqueSlug(title, postId),
		content,
		excerpt: getExcerpt(content),
		readingTimeMinutes: getReadingTimeMinutes(content),
		status: isPublished ? PostStatus.PUBLISHED : PostStatus.DRAFT,
		publishedAt: isPublished ? new Date() : null,
	};

	const tagsData = uniqueTagIds.map((tagId) => ({ tagId }));

	let savedPostId = postId;

	try {
		if (savedPostId) {
			const existing = await prisma.post.findFirst({
				where: { id: postId, authorId: user.id },
				select: { id: true },
			});
			if (!existing) {
				return { ok: false, error: 'No se encontró el borrador' };
			}

			await prisma.post.update({
				where: { id: savedPostId },
				data: {
					...postData,
					tags: { deleteMany: {}, create: tagsData },
				},
			});
		} else {
			const created = await prisma.post.create({
				data: {
					...postData,
					authorId: user.id,
					tags: { create: tagsData },
				},
				select: { id: true },
			});
			savedPostId = created.id;
		}
	} catch (error) {
		console.error('Error al guardar el artículo', error);
		return {
			ok: false,
			error: 'No se pudo guardar el artículo, inténtalo de nuevo',
		};
	}

	if (isPublished) {
		revalidatePath('/dashboard');
	}

	return { ok: true, postId: savedPostId };
}
