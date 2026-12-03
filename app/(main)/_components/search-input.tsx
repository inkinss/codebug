'use client';

import { SearchIcon, XIcon } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Kbd, KbdGroup } from '@/components/ui/kbd';
import { Spinner } from '@/components/ui/spinner';

// const items = [
// 	'Accordion',
// 	'Alert',
// 	'Avatar',
// 	'Badge',
// 	'Button',
// 	'Button Group',
// 	'Calendar',
// 	'Card',
// 	'Checkbox',
// 	'Combobox',
// 	'Dialog',
// 	'Input',
// 	'Select',
// 	'Tabs',
// 	'Tooltip',
// ];

const SearchInput = () => {
	const [query, setQuery] = useState('');
	const [isLoading, setIsLoading] = useState(false);
	const [isMac, setIsMac] = useState(true);

	const inputRef = useRef<HTMLInputElement>(null);

	const id = useId();
	const statusId = `${id}-status`;

	useEffect(() => {
		setIsMac(/Mac|iPhone|iPad/.test(navigator.userAgent));

		const handleKeyDown = (event: KeyboardEvent) => {
			if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
				event.preventDefault();
				inputRef.current?.focus();
			}
		};

		document.addEventListener('keydown', handleKeyDown);
		return () => document.removeEventListener('keydown', handleKeyDown);
	}, []);

	useEffect(() => {
		if (!query) {
			setIsLoading(false);
			return;
		}
		setIsLoading(true);
		const timeout = setTimeout(() => setIsLoading(false), 600);
		return () => clearTimeout(timeout);
	}, [query]);

	// const results = items.filter((item) =>
	// 	item.toLowerCase().includes(query.trim().toLowerCase()),
	// );

	const handleClear = () => {
		setQuery('');
		inputRef.current?.focus();
	};

	return (
		<div className="w-full max-w-xs space-y-2">
			<div className="relative">
				<SearchIcon
					aria-hidden="true"
					className="text-muted-foreground pointer-events-none absolute top-1/2 size-4 -translate-y-1/2"
				/>
				<Input
					ref={inputRef}
					id={id}
					type="text"
					role="searchbox"
					enterKeyHint="search"
					autoComplete="off"
					placeholder="Buscar..."
					value={query}
					onChange={(e) => setQuery(e.target.value)}
					onKeyDown={(e) => {
						if (e.key === 'Escape') {
							if (query) setQuery('');
							else e.currentTarget.blur();
						}
					}}
					aria-describedby={statusId}
					aria-keyshortcuts="Meta+K Control+K"
					className="pr-16 pl-6"
				/>
				<div className="absolute inset-y-0 right-0 flex items-center pr-1.5">
					{isLoading ? (
						<Spinner
							aria-hidden="true"
							className="text-muted-foreground mr-1 size-4"
						/>
					) : query ? (
						<Button
							variant="ghost"
							size="icon-xs"
							onClick={handleClear}
							aria-label="Clear search"
							className="text-muted-foreground cursor-pointer"
						>
							<XIcon />
						</Button>
					) : (
						<KbdGroup aria-hidden="true">
							<Kbd>{isMac ? '⌘' : 'Ctrl'}</Kbd>
							<Kbd>K</Kbd>
						</KbdGroup>
					)}
				</div>
			</div>
		</div>
	);
};

export default SearchInput;
