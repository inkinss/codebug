'use client';

import type { MDXEditorMethods } from '@mdxeditor/editor';
import '@mdxeditor/editor/style.css';
import type { Ref } from 'react';
import { ForwardRefEditor } from './ForwardRefEditor';

type MarkdownEditorProps = {
	markdown: string;
	onChange: (markdown: string) => void;
	editorRef?: Ref<MDXEditorMethods>;
};

const MarkdownEditor = ({
	markdown,
	onChange,
	editorRef,
}: MarkdownEditorProps) => {
	return (
		<div className="flex flex-col gap-2">
			<span className="text-[0.625rem] font-semibold tracking-widest text-light uppercase">
				Contenido
			</span>
			<ForwardRefEditor
				ref={editorRef}
				markdown={markdown}
				onChange={(value) => onChange(value)}
				placeholder="Empieza a escribir en Markdown..."
				className="border border-transparent border-b-input focus-within:border-b-span **:text-white/80!"
				contentEditableClassName="text-black min-h-[220px] max-w-none outline-none [&_blockquote]:border-l-2 [&_blockquote]:border-white/20 [&_blockquote]:pl-4 [&_code]:font-mono [&_h1]:font-heading [&_h1]:text-3xl [&_h1]:font-bold [&_h2]:font-heading [&_h2]:text-2xl [&_h2]:font-bold [&_h3]:font-heading [&_h3]:text-xl [&_h3]:font-bold [&_pre]:bg-button/30 [&_pre]:p-4"
			/>
		</div>
	);
};

export default MarkdownEditor;
