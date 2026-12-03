import { LogIn } from 'lucide-react';
import Link from 'next/link';
import {
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
} from '@/components/ui/sidebar';
import { Skeleton } from '@/components/ui/skeleton';
import { getCurrentUser } from '@/lib/auth/session';
import { UserMenuDropdown } from './user-menu-dropdown';

export const UserMenuSkeleton = () => (
	<SidebarMenu>
		<SidebarMenuItem>
			<SidebarMenuButton size="lg" disabled>
				<Skeleton className="size-8 rounded-lg" />
				<div className="grid flex-1 gap-1.5 group-data-[collapsible=icon]:hidden">
					<Skeleton className="h-3 w-24" />
					<Skeleton className="h-3 w-32" />
				</div>
			</SidebarMenuButton>
		</SidebarMenuItem>
	</SidebarMenu>
);

export const UserMenu = async () => {
	const user = await getCurrentUser();

	if (!user) {
		return (
			<SidebarMenu>
				<SidebarMenuItem>
					<SidebarMenuButton
						tooltip="Iniciar sesión"
						render={<Link href="/sign-in" />}
						className="text-white/75 hover:bg-white/10 hover:text-white"
					>
						<LogIn />
						<span>Iniciar sesión</span>
					</SidebarMenuButton>
				</SidebarMenuItem>
			</SidebarMenu>
		);
	}

	return (
		<UserMenuDropdown
			user={{
				name: user.name,
				email: user.email,
				image: user.image,
				username: user.username,
			}}
		/>
	);
};
