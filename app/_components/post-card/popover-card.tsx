'use client';
import { EllipsisVertical } from 'lucide-react';
import {
	type CardActionSection,
	cardActionSections,
} from '@/app/_const/popover-action';
import { Button } from '@/components/ui/button';
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from '@/components/ui/popover';
import { cn } from '@/lib/utils';

type PopoverCardProps = {
	sections?: CardActionSection[];
	onAction?: (actionId: string) => void;
};

export const PopoverCard = ({
	sections = cardActionSections,
	onAction,
}: PopoverCardProps) => {
	return (
		<Popover>
			<PopoverTrigger
				render={
					<Button className="px-3 border-none hover:border" variant="outline">
						<EllipsisVertical />
					</Button>
				}
			/>
			<PopoverContent
				className="w-44 bg-popoverbackground p-0 gap-2"
				align="end"
			>
				{sections.map((section, index) => (
					<div key={section.id}>
						{index > 0 && <div className="my-1 h-px bg-border" />}

						{section.label && (
							<p className="px-3 py-2 text-xs font-medium text-muted-foreground">
								{section.label}
							</p>
						)}

						{section.actions.map(({ id, label, icon: Icon, destructive }) => (
							<button
								key={id}
								type="button"
								onClick={() => onAction?.(id)}
								className={cn(
									'flex w-full items-center gap-2 px-2 rounded-none py-2 text-sm hover:bg-white/15',
									destructive && 'text-red-400',
								)}
							>
								<Icon
									className={cn(
										'size-4 text-white/40',
										destructive && 'text-red-400',
									)}
								/>
								{label}
							</button>
						))}
					</div>
				))}
			</PopoverContent>
		</Popover>
	);
};
