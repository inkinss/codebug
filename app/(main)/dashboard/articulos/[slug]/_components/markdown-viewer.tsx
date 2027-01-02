'use client';

import '@mdxeditor/editor/style.css';
import dynamic from 'next/dynamic';

// MDXEditor depende de APIs del navegador; igual que en el editor de
// redacción, se carga solo en el cliente.
const ReadonlyMarkdown = dynamic(() => import('./readonly-markdown'), {
	ssr: false,
	loading: () => (
		<div className="flex flex-col gap-3 py-4" aria-hidden="true">
			<div className="h-4 w-3/4 animate-pulse rounded bg-white/10" />
			<div className="h-4 w-full animate-pulse rounded bg-white/10" />
			<div className="h-4 w-5/6 animate-pulse rounded bg-white/10" />
		</div>
	),
});

type MarkdownViewerProps = {
	markdown: string;
};

export const MarkdownViewer = ({ markdown }: MarkdownViewerProps) => {
	return <ReadonlyMarkdown markdown={markdown} />;
};
