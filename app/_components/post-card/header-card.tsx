import { PopoverCard } from './popover-card';

type HeaderCardProps = {
	url: string;
};

const HeaderCard = ({ url }: HeaderCardProps) => {
	return (
		<header className="border flex justify-between items-center py-2 px-4">
			<span className="text-white/50">{`~/articulos/${url}/titulo.md`}</span>
			<div>
				<PopoverCard />
			</div>
		</header>
	);
};

export default HeaderCard;
