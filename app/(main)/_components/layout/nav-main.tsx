'use client';

import { Plus } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
	SidebarGroup,
	SidebarGroupContent,
	SidebarGroupLabel,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
	useSidebar,
} from '@/components/ui/sidebar';
import { mainNav } from './nav-items';

const isActive = (pathname: string, href: string, exact?: boolean) =>
	exact
		? pathname === href
		: pathname === href || pathname.startsWith(`${href}/`);

export const NavMain = () => {
	const pathname = usePathname();
	const { open } = useSidebar();

	return (
		<>
			<SidebarGroup>
				<SidebarGroupLabel>Tu Espacio</SidebarGroupLabel>
				{open ? (
					<Button className="my-2 hover:bg-white hover:text-black">
						<Link href="/dashboard/posts/new">Redactar</Link>
					</Button>
				) : (
					<SidebarMenuButton
						className="bg-white text-background"
						tooltip="redactar"
						render={<Link href="/dashboard/posts/new" />}
					>
						<Plus />
					</SidebarMenuButton>
				)}
			</SidebarGroup>
			<SidebarGroup>
				<SidebarGroupLabel className="text-white/60">
					Principal
				</SidebarGroupLabel>
				<SidebarGroupContent>
					<SidebarMenu>
						{mainNav.map((item) => (
							<SidebarMenuItem key={item.href}>
								<SidebarMenuButton
									isActive={isActive(pathname, item.href, item.exact)}
									tooltip={item.title}
									render={<Link href={item.href} />}
									className="text-white hover:bg-white/10 hover:text-white data-active:bg-white/15 data-active:text-white"
								>
									<item.icon />
									<span>{item.title}</span>
								</SidebarMenuButton>
							</SidebarMenuItem>
						))}
					</SidebarMenu>
				</SidebarGroupContent>
			</SidebarGroup>
		</>
	);
};
