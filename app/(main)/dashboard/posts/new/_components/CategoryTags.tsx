'use client';

import { cn } from 'cn';
import { Check, ChevronDown } from 'lucide-react';
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from '@/components/ui/popover';
import type { CategoryTag } from '@/lib/db/categories';

export const MAX_TAGS_PER_POST = 3;

type CategoryTagsProps = {
	tags: CategoryTag[];
	hasCategory: boolean;
	selectedTagIds: string[];
	onToggle: (tagId: string) => void;
};

const CategoryTags = ({
	tags,
	hasCategory,
	selectedTagIds,
	onToggle,
}: CategoryTagsProps) => {
	const limitReached = selectedTagIds.length >= MAX_TAGS_PER_POST;
	const selectedTags = tags.filter((tag) => selectedTagIds.includes(tag.id));

	return (
		<div className="flex w-full flex-col gap-2 md:w-1/2">
			<div className="flex items-center justify-between">
				<span className="text-[0.625rem] font-semibold tracking-widest text-light uppercase">
					Etiquetas
				</span>
				<span className="text-[0.625rem] tracking-widest text-light/70 uppercase">
					{selectedTagIds.length}/{MAX_TAGS_PER_POST}
				</span>
			</div>
			<Popover>
				<PopoverTrigger
					disabled={tags.length === 0}
					className="flex h-11 w-full items-center justify-between gap-2 border border-input bg-input px-4 text-left text-sm text-white outline-none focus-visible:border-span disabled:cursor-not-allowed disabled:opacity-50"
				>
					<span className="truncate">
						{selectedTags.length === 0 ? (
							<span className="text-light/70">
								{tags.length === 0
									? hasCategory
										? 'Sin etiquetas para esta categoría'
										: 'Selecciona una categoría'
									: 'Selecciona hasta 3 etiquetas'}
							</span>
						) : (
							selectedTags.map((tag) => `#${tag.name}`).join(', ')
						)}
					</span>
					<ChevronDown
						aria-hidden="true"
						className="size-4 shrink-0 text-light"
					/>
				</PopoverTrigger>
				<PopoverContent
					align="start"
					className="w-[var(--anchor-width)] border border-input bg-popoverbackground p-0 text-white"
				>
					<div className="no-scrollbar flex max-h-60 flex-col overflow-y-auto p-1">
						{tags.map((tag) => {
							const isSelected = selectedTagIds.includes(tag.id);
							const isDisabled = limitReached && !isSelected;

							return (
								<button
									key={tag.id}
									type="button"
									aria-pressed={isSelected}
									disabled={isDisabled}
									onClick={() => onToggle(tag.id)}
									className={cn(
										'flex cursor-pointer items-center justify-between px-3 py-2 text-left text-sm transition-colors',
										'hover:bg-button/70 disabled:cursor-not-allowed disabled:opacity-40',
										isSelected && 'text-span',
									)}
								>
									<span>
										<span className="text-span">#</span>
										{tag.name}
									</span>
									{isSelected && (
										<Check aria-hidden="true" className="size-4" />
									)}
								</button>
							);
						})}
					</div>
				</PopoverContent>
			</Popover>
		</div>
	);
};

export default CategoryTags;
