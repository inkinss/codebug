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
			<SidebarInset>
				<header className="flex items-center gap-2 px-4 pt-4 md:hidden">
					<SidebarTrigger />
				</header>
				<main className="px-4 h-screen pt-5 md:pl-8 bg-contentSidebar">
					<InputSearch />
					<section className="mt-5">{children}</section>
				</main>
			</SidebarInset>
		</SidebarProvider>
	);
}
