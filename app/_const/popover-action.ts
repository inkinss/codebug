import {
	Bookmark,
	EyeOff,
	Flag,
	Link,
	type LucideIcon,
	Share2,
	UserPlus,
} from 'lucide-react';

export type CardAction = {
	id: string;
	label: string;
	icon: LucideIcon;
	destructive?: boolean;
};

export type CardActionSection = {
	id: string;
	label?: string; // el label de la sección (opcional)
	actions: CardAction[];
};

export const cardActionSections: CardActionSection[] = [
	{
		id: 'actions',
		label: 'Acciones',
		actions: [
			{ id: 'save', label: 'Guardar', icon: Bookmark },
			{ id: 'copy-link', label: 'Copiar enlace', icon: Link },
			{ id: 'share', label: 'Compartir', icon: Share2 },
			{ id: 'follow', label: 'Seguir al autor', icon: UserPlus },
		],
	},
	{
		id: 'moderation',
		actions: [
			{ id: 'not-interested', label: 'No me interesa', icon: EyeOff },
			{ id: 'report', label: 'Reportar', icon: Flag, destructive: true },
		],
	},
];
