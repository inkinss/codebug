import { ViewTransition } from 'react';
import {
	SidebarInset,
	SidebarProvider,
	SidebarTrigger,
} from '@/components/ui/sidebar';
import { AppSidebar } from './_components/layout/app-sidebar';
import InputSearch from './_components/search-input';

export default function Layout({ children }: { children: React.ReactNode }) {
	return (
		<SidebarProvider>
			<AppSidebar />
			<SidebarInset className="bg-contentSidebar">
				<header className="flex items-center gap-2 px-4 pt-4 md:hidden">
					<SidebarTrigger />
				</header>
				<div className="flex flex-1 flex-col px-4 pt-5 pb-8 md:pl-8">
					<InputSearch />
					<section className="mt-5">
						<ViewTransition default="fade-page">{children}</ViewTransition>
					</section>
				</div>
			</SidebarInset>
		</SidebarProvider>
	);
}
