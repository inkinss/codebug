'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

const tabs = [
	{ value: 'codebug', label: 'codebug', href: '/dashboard/feed' },
	{ value: 'frontend', label: 'frontend', href: '/dashboard/feed/frontend' },
	{ value: 'backend', label: 'backend', href: '/dashboard/feed/backend' },
];

export function TabsLine() {
	const pathname = usePathname();
	const lastSegment = pathname.split('/').filter(Boolean).pop();

	const current = tabs.find((t) => t.value === lastSegment)?.value ?? 'codebug';

	return (
		<Tabs value={current}>
			<TabsList variant="line">
				{tabs.map((t) => (
					<TabsTrigger
						key={t.value}
						value={t.value}
						nativeButton={false}
						render={<Link href={t.href} />}
					>
						{t.label}
					</TabsTrigger>
				))}
			</TabsList>
		</Tabs>
	);
}
