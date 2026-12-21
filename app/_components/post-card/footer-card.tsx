import { Clock, Eye } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Label } from '@/components/ui/label';

type FooterCardProps = {
	urlAvatar?: string | null;
	nameAuthor: string;
	durationRead: string;
	numberViewer: string;
};

const getInitials = (name: string) => {
	const initials = name
		.trim()
		.split(/\s+/)
		.slice(0, 2)
		.map((word) => word[0])
		.join('')
		.toUpperCase();

	return initials || 'CN';
};

const FooterCard = (props: FooterCardProps) => {
	return (
		<section className="flex border-l border-r border-b">
			<div className="flex-1 px-3 py-2">
				<Avatar className="border-none flex w-full gap-3">
					<AvatarImage
						src={props.urlAvatar ?? undefined}
						alt={props.nameAuthor}
					/>
					<AvatarFallback className="rounded-none size-8">
						{getInitials(props.nameAuthor)}
					</AvatarFallback>
					<Label>{props.nameAuthor}</Label>
				</Avatar>
			</div>
			<div className="flex gap-2 px-3 items-center border-l">
				<Clock size={'1rem'} />
				<span className="text-[.8rem]">{props.durationRead}</span>
			</div>
			<div className="flex px-3 gap-2 items-center border-l">
				<Eye size={'1rem'} />
				<span className="text-[.8rem]">{props.numberViewer}</span>
			</div>
		</section>
	);
};

export default FooterCard;
