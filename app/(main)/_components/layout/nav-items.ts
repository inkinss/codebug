import {
	Bookmark,
	Compass,
	Home,
	type LucideIcon,
	Pencil,
	RssIcon,
	Settings,
} from 'lucide-react';

export type NavItem = {
	title: string;
	href: string;
	icon: LucideIcon;
	badge?: string;
	exact?: boolean;
};

const INITIAL_URL = '/dashboard';

export const mainNav: NavItem[] = [
	{ title: 'Inicio', href: `${INITIAL_URL}`, icon: Home, exact: true },
	{ title: 'Feed', href: `${INITIAL_URL}/feed`, icon: RssIcon },
	{ title: 'Explorar', href: `${INITIAL_URL}/explore`, icon: Compass },
	{ title: 'Marcadores', href: `${INITIAL_URL}/bookmarks`, icon: Bookmark },
];

export const authorNav: NavItem[] = [
	{
		title: 'Mis Publicaciones',
		href: `${INITIAL_URL}/posts`,
		icon: Pencil,
	},
];

export const createNav: NavItem[] = [
	{ title: 'Escribir', href: '/dashboard/posts/new', icon: Pencil },
];

export const accountNav: NavItem[] = [
	{ title: 'Ajustes', href: '/settings/profile', icon: Settings },
];
