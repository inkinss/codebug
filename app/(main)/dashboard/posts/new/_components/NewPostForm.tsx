'use client';

import { useState } from 'react';
import type { CategoryWithTags } from '@/lib/db/categories';
import CategorySelect from './CategorySelect';
import CategoryTags, { MAX_TAGS_PER_POST } from './CategoryTags';
import MarkdownEditor from './MarkdownEditor';
import PostTitleInput from './PostTitleInput';
import PublishActions from './PublishActions';

type FormErrors = {
	title?: string;
	category?: string;
	content?: string;
};

const DRAFT_STORAGE_KEY = 'codebug:post-draft';

type NewPostFormProps = {
	categories: CategoryWithTags[];
};

const NewPostForm = ({ categories }: NewPostFormProps) => {
	const [title, setTitle] = useState('');
	const [categoryId, setCategoryId] = useState('');
	const [selectedTagIds, setSelectedTagIds] = useState<string[]>([]);
	const [markdown, setMarkdown] = useState('');
	const [errors, setErrors] = useState<FormErrors>({});
	const [status, setStatus] = useState<string | null>(null);

	const category = categories.find((item) => item.id === categoryId);

	const handleCategoryChange = (id: string) => {
		setCategoryId(id);
		setSelectedTagIds([]);
		setErrors((prev) => ({ ...prev, category: undefined }));
		setStatus(null);
	};

	const handleToggleTag = (tagId: string) => {
		setSelectedTagIds((prev) => {
			if (prev.includes(tagId)) return prev.filter((id) => id !== tagId);
			if (prev.length >= MAX_TAGS_PER_POST) return prev;
			return [...prev, tagId];
		});
		setStatus(null);
	};

	const validate = (requireContent: boolean) => {
		const nextErrors: FormErrors = {};
		if (!title.trim()) nextErrors.title = 'El título es obligatorio';
		if (!categoryId) nextErrors.category = 'Selecciona una categoría';
		if (requireContent && !markdown.trim()) {
			nextErrors.content = 'Escribe el contenido antes de publicar';
		}
		setErrors(nextErrors);
		return Object.keys(nextErrors).length === 0;
	};

	const handleSaveDraft = () => {
		if (!validate(false)) {
			setStatus(null);
			return;
		}
		localStorage.setItem(
			DRAFT_STORAGE_KEY,
			JSON.stringify({
				title: title.trim(),
				categoryId,
				tagIds: selectedTagIds,
				markdown,
				status: 'DRAFT',
			}),
		);
		setStatus('Borrador guardado en este navegador');
	};

	const handlePublish = () => {
		if (!validate(true)) {
			setStatus(null);
			return;
		}
		// TODO: enviar el artículo a la API de publicación cuando esté disponible.
		setStatus('Artículo listo para publicar');
	};

	return (
		<form
			className="flex flex-col gap-6"
			onSubmit={(event) => {
				event.preventDefault();
				handlePublish();
			}}
		>
			<PostTitleInput
				value={title}
				onChange={(value) => {
					setTitle(value);
					setErrors((prev) => ({ ...prev, title: undefined }));
					setStatus(null);
				}}
				error={errors.title}
			/>

			<div className="flex flex-col gap-6 md:flex-row">
				<CategorySelect
					categories={categories}
					value={categoryId}
					onChange={handleCategoryChange}
					error={errors.category}
				/>
				<CategoryTags
					tags={category?.tags ?? []}
					hasCategory={Boolean(categoryId)}
					selectedTagIds={selectedTagIds}
					onToggle={handleToggleTag}
				/>
			</div>

			<MarkdownEditor
				markdown={markdown}
				onChange={(value) => {
					setMarkdown(value);
					setErrors((prev) => ({ ...prev, content: undefined }));
					setStatus(null);
				}}
			/>
			{errors.content && (
				<p className="-mt-4 text-xs text-red-400">{errors.content}</p>
			)}

			{status && (
				<p role="status" className="text-xs text-span">
					{status}
				</p>
			)}

			<PublishActions onPublish={handlePublish} onSaveDraft={handleSaveDraft} />
		</form>
	);
};

export default NewPostForm;
