'use client';

import { ChevronDown } from 'lucide-react';
import type { CategoryWithTags } from '@/lib/db/categories';

type CategorySelectProps = {
	categories: CategoryWithTags[];
	value: string;
	onChange: (categoryId: string) => void;
	error?: string;
};

const CategorySelect = ({
	categories,
	value,
	onChange,
	error,
}: CategorySelectProps) => {
	return (
		<div className="flex w-full flex-col gap-2 md:w-1/2">
			<label
				htmlFor="post-category"
				className="text-[0.625rem] font-semibold tracking-widest text-light uppercase"
			>
				Categoría
			</label>
			<div className="relative">
				<select
					id="post-category"
					name="category"
					value={value}
					onChange={(event) => onChange(event.target.value)}
					aria-invalid={Boolean(error)}
					className="h-11 w-full appearance-none border border-input bg-input px-4 pr-10 text-sm text-white outline-none focus-visible:border-span"
				>
					<option value="" className="bg-popoverbackground text-light" disabled>
						Selecciona una categoría
					</option>
					{categories.map((category) => (
						<option
							key={category.id}
							value={category.id}
							className="bg-popoverbackground text-white"
						>
							{category.name}
						</option>
					))}
				</select>
				<ChevronDown
					aria-hidden="true"
					className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-light"
				/>
			</div>
			{error && <p className="text-xs text-red-400">{error}</p>}
		</div>
	);
};

export default CategorySelect;
