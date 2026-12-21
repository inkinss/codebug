'use client';

import { ChevronsUpDown, LogOut, Settings, User } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
	useSidebar,
} from '@/components/ui/sidebar';
import { authClient } from '@/lib/auth-client';

export type UserMenuUser = {
	name: string;
	email: string;
	image?: string | null;
	username?: string | null;
};

const getInitials = (name: string) =>
	name
		.trim()
		.split(/\s+/)
		.slice(0, 2)
		.map((part) => part.charAt(0).toUpperCase())
		.join('');

export const UserMenuDropdown = ({ user }: { user: UserMenuUser }) => {
	const { isMobile } = useSidebar();
	const router = useRouter();

	const signOut = async () => {
		await authClient.signOut();
		router.push('/sign-in');
		router.refresh();
	};

	return (
		<SidebarMenu>
			<SidebarMenuItem>
				<DropdownMenu>
					<DropdownMenuTrigger
						render={
							<SidebarMenuButton
								size="lg"
								className="text-white/75 hover:bg-white/10 hover:text-white data-popup-open:bg-white/10 data-popup-open:text-white"
							/>
						}
					>
						<Avatar className="size-8 rounded-lg">
							{user.image ? (
								<AvatarImage src={user.image} alt={user.name} />
							) : null}
							<AvatarFallback className="rounded-lg">
								{getInitials(user.name)}
							</AvatarFallback>
						</Avatar>
						<div className="grid flex-1 text-left text-sm leading-tight group-data-[collapsible=icon]:hidden">
							<span className="truncate font-medium">{user.name}</span>
							<span className="truncate text-xs text-white/60">
								{user.email}
							</span>
						</div>
						<ChevronsUpDown className="ml-auto size-4 group-data-[collapsible=icon]:hidden" />
					</DropdownMenuTrigger>
					<DropdownMenuContent
						className="min-w-56"
						side={isMobile ? 'bottom' : 'right'}
						align="end"
						sideOffset={8}
					>
						<DropdownMenuGroup>
							<DropdownMenuLabel className="p-0 font-normal">
								<div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
									<Avatar className="size-8 rounded-lg">
										{user.image ? (
											<AvatarImage src={user.image} alt={user.name} />
										) : null}
										<AvatarFallback className="rounded-lg">
											{getInitials(user.name)}
										</AvatarFallback>
									</Avatar>
									<div className="grid flex-1 text-left text-sm leading-tight">
										<span className="truncate font-medium">{user.name}</span>
										<span className="truncate text-xs text-muted-foreground">
											{user.email.toLocaleLowerCase()}
										</span>
									</div>
								</div>
							</DropdownMenuLabel>
						</DropdownMenuGroup>

						<DropdownMenuSeparator />

						<DropdownMenuGroup>
							{user.username ? (
								<DropdownMenuItem
									render={<Link href={`/u/${user.username}`} />}
								>
									<User />
									Perfil
								</DropdownMenuItem>
							) : null}
							<DropdownMenuItem render={<Link href="/settings/profile" />}>
								<Settings />
								Ajustes
							</DropdownMenuItem>
						</DropdownMenuGroup>

						<DropdownMenuSeparator />

						<DropdownMenuItem variant="destructive" onClick={signOut}>
							<LogOut />
							Cerrar sesión
						</DropdownMenuItem>
					</DropdownMenuContent>
				</DropdownMenu>
			</SidebarMenuItem>
		</SidebarMenu>
	);
};
