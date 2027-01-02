import { ArrowLeft, CalendarDays, Clock, Eye } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ViewTransition } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { getPostUnique } from '@/lib/db/post-unique';
import { MarkdownViewer } from './_components/markdown-viewer';

// next.config.ts usa cacheComponents: true; la página hace una consulta
// a la DB, así que se permite el render dinámico/bloqueante (igual que
// en dashboard/posts/new/page.tsx).
export const instant = false;

type ArticlePageProps = {
	params: Promise<{ slug: string }>;
};

const dateFormatter = new Intl.DateTimeFormat('es-ES', {
	day: 'numeric',
	month: 'long',
	year: 'numeric',
});

const compactNumber = new Intl.NumberFormat('en-US', {
	notation: 'compact',
	maximumFractionDigits: 1,
});

const getInitials = (name: string) => {
	const initials = name
		.trim()
		.split(/\s+/)
		.slice(0, 2)
		.map((word) => word[0])
		.join('')
		.toUpperCase();

	return initials || 'CN';
};

const getStatusLabel = (status: string) => {
	if (status === 'DRAFT') return 'Borrador';
	if (status === 'ARCHIVED') return 'Archivado';
	return null;
};

export async function generateMetadata({
	params,
}: ArticlePageProps): Promise<Metadata> {
	const { slug } = await params;
	const post = await getPostUnique(slug);

	return {
		title: post
			? `${post.title} · Codebug`
			: 'Artículo no encontrado · Codebug',
	};
}

const ArticlePage = async ({ params }: ArticlePageProps) => {
	// En Next 15+ los params de una ruta dinámica son una Promise.
	const { slug } = await params;
	const post = await getPostUnique(slug);

	if (!post) {
		notFound();
	}

	const statusLabel = getStatusLabel(post.status);
	const displayDate = post.publishedAt ?? post.createdAt;

	return (
		<ViewTransition name={post.id} share="auto">
			<article className="mx-auto w-full max-w-3xl pb-16">
				<Link
					href="/dashboard"
					className="inline-flex items-center gap-1.5 text-sm text-light transition-colors hover:text-white"
				>
					<ArrowLeft className="size-4" aria-hidden="true" />
					Volver a los artículos
				</Link>

				<div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
					<span className="font-mono text-xs text-white/50">
						{`~/articulos/${post.section.slug}/${post.slug}.md`}
					</span>
					{statusLabel && (
						<span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 text-[0.625rem] font-semibold tracking-widest text-amber-300 uppercase">
							{statusLabel}
						</span>
					)}
				</div>

				<h1 className="mt-3 font-heading text-3xl leading-tight font-bold text-white md:text-4xl">
					{post.title}
				</h1>

				{post.excerpt && (
					<p className="mt-3 text-base leading-relaxed text-textCard">
						{post.excerpt}
					</p>
				)}

				<div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 border-y border-white/10 py-3">
					<div className="flex items-center gap-2">
						<Avatar size="sm">
							<AvatarImage
								src={post.author.image ?? undefined}
								alt={post.author.name}
							/>
							<AvatarFallback>{getInitials(post.author.name)}</AvatarFallback>
						</Avatar>
						<span className="text-sm text-white/80">{post.author.name}</span>
					</div>

					<span className="flex items-center gap-1.5 text-xs text-light">
						<CalendarDays className="size-3.5" aria-hidden="true" />
						{dateFormatter.format(displayDate)}
					</span>

					<span className="flex items-center gap-1.5 text-xs text-light">
						<Clock className="size-3.5" aria-hidden="true" />
						{`${post.readingTimeMinutes} min de lectura`}
					</span>

					<span className="flex items-center gap-1.5 text-xs text-light">
						<Eye className="size-3.5" aria-hidden="true" />
						{compactNumber.format(post.viewCount)}
					</span>
				</div>

				{post.tags.length > 0 && (
					<div className="py-3 flex flex-wrap gap-2 border-b items-center">
						{post.tags.map(({ tag }) => (
							<Badge key={tag.id} className="gap-1">
								<span className="text-[0.75rem] text-indigo-400">#</span>
								{tag.name}
							</Badge>
						))}
					</div>
				)}

				<div className="article-markdown border-white/10 pt-8">
					<MarkdownViewer key={post.id} markdown={post.content} />
				</div>
			</article>
		</ViewTransition>
	);
};

export default ArticlePage;
