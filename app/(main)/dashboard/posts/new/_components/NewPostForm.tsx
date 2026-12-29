'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { notifyPostPublished } from '@/components/ui/toast';
import type { CategoryWithTags } from '@/lib/db/categories';
import { savePost } from '../actions';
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

type NewPostFormProps = {
	categories: CategoryWithTags[];
};

const NewPostForm = ({ categories }: NewPostFormProps) => {
	const router = useRouter();
	const [title, setTitle] = useState('');
	const [categoryId, setCategoryId] = useState('');
	const [selectedTagIds, setSelectedTagIds] = useState<string[]>([]);
	const [markdown, setMarkdown] = useState('');
	const [errors, setErrors] = useState<FormErrors>({});
	const [status, setStatus] = useState<string | null>(null);
	const [isPending, setIsPending] = useState(false);
	const [draftPostId, setDraftPostId] = useState<string | null>(null);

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

	const handleSaveDraft = async () => {
		if (!validate(false)) {
			setStatus(null);
			return;
		}

		setIsPending(true);
		try {
			const result = await savePost({
				postId: draftPostId ?? undefined,
				title: title.trim(),
				sectionId: categoryId,
				tagIds: selectedTagIds,
				content: markdown,
				status: 'DRAFT',
			});

			if (!result.ok) {
				setStatus(result.error);
				return;
			}

			setDraftPostId(result.postId);
			setStatus('Borrador guardado');
		} catch {
			setStatus('No se pudo guardar el borrador, inténtalo de nuevo');
		} finally {
			setIsPending(false);
		}
	};

	const handlePublish = async () => {
		if (!validate(true)) {
			setStatus(null);
			return;
		}

		const publishedTitle = title.trim();
		setIsPending(true);
		try {
			const result = await savePost({
				postId: draftPostId ?? undefined,
				title: publishedTitle,
				sectionId: categoryId,
				tagIds: selectedTagIds,
				content: markdown,
				status: 'PUBLISHED',
			});

			if (!result.ok) {
				setStatus(result.error);
				return;
			}

			notifyPostPublished(publishedTitle);
			router.push('/dashboard');
		} catch {
			setStatus('No se pudo publicar el artículo, inténtalo de nuevo');
		} finally {
			setIsPending(false);
		}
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

			<PublishActions
				onPublish={handlePublish}
				onSaveDraft={handleSaveDraft}
				isPending={isPending}
			/>
		</form>
	);
};

export default NewPostForm;
