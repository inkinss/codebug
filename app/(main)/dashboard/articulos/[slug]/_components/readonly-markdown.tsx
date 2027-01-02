'use client';

import {
	headingsPlugin,
	listsPlugin,
	MDXEditor,
	markdownShortcutPlugin,
	quotePlugin,
	thematicBreakPlugin,
} from '@mdxeditor/editor';

type ReadonlyMarkdownProps = {
	markdown: string;
};

// La tipografía del contenido se define en app/globals.css bajo
// `.article-markdown`: en modo lectura el contenteditable es "false"
// y los estilos propios de MDXEditor pisan las utilidades de Tailwind.
const ReadonlyMarkdown = ({ markdown }: ReadonlyMarkdownProps) => {
	return (
		<MDXEditor
			markdown={markdown}
			readOnly
			plugins={[
				headingsPlugin(),
				listsPlugin(),
				quotePlugin(),
				thematicBreakPlugin(),
				markdownShortcutPlugin(),
			]}
		/>
	);
};

export default ReadonlyMarkdown;
