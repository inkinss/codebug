'use client';

import { Input } from '@/components/ui/input';

type PostTitleInputProps = {
	value: string;
	onChange: (value: string) => void;
	error?: string;
};

const PostTitleInput = ({ value, onChange, error }: PostTitleInputProps) => {
	return (
		<div className="flex flex-col gap-2">
			<label
				htmlFor="post-title"
				className="text-[0.625rem] font-semibold tracking-widest text-light uppercase"
			>
				Título del artículo
			</label>
			<Input
				id="post-title"
				name="title"
				type="text"
				autoComplete="off"
				placeholder="Escribe el título de tu artículo..."
				value={value}
				onChange={(event) => onChange(event.target.value)}
				aria-invalid={Boolean(error)}
				className="h-auto border py-4 text-xl font-semibold text-white placeholder:text-light/50 md:text-2xl"
			/>
			{error && <p className="text-xs text-red-400">{error}</p>}
		</div>
	);
};

export default PostTitleInput;
