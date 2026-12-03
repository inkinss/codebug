import { Suspense } from 'react';
import {
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarHeader,
	SidebarTrigger,
} from '@/components/ui/sidebar';
import { NavMain } from './nav-main';
import { UserMenu, UserMenuSkeleton } from './user-menu';

export const AppSidebar = () => {
	return (
		<Sidebar collapsible="icon">
			<SidebarHeader className="pt-5">
				<SidebarTrigger className="text-white/75 hover:bg-white/10 hover:text-white" />
			</SidebarHeader>

			<SidebarContent>
				<NavMain />
			</SidebarContent>

			<SidebarFooter>
				<Suspense fallback={<UserMenuSkeleton />}>
					<UserMenu />
				</Suspense>
			</SidebarFooter>
		</Sidebar>
	);
};
