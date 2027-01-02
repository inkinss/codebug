import { PopoverCard } from './popover-card';

type HeaderCardProps = {
	pathLabel: string;
};

const HeaderCard = ({ pathLabel }: HeaderCardProps) => {
	return (
		<header className="border flex justify-between items-center py-2 px-4">
			<span className="text-white/50">{pathLabel}</span>
			<div className="relative z-10">
				<PopoverCard />
			</div>
		</header>
	);
};

export default HeaderCard;
