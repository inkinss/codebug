import { Badge } from '@/components/ui/badge';

type BodyCardTag = {
	id: string;
	name: string;
};

type BodyCardProps = {
	title: string;
	excerpt: string;
	tags: BodyCardTag[];
};

const BodyCard = (props: BodyCardProps) => {
	return (
		<section className="relative flex flex-col flex-1 px-4 py-4 border-l border-r border-b">
			<div className="bg-[rgb(155,178,255)] absolute h-1 w-2/3 top-0 left-0"></div>
			<h3 className="font-bold text-xl mb-1 transition-colors group-hover:text-span">
				{props.title}
			</h3>
			<p className="text-textCard line-clamp-2">{props.excerpt}</p>
			<div className="mt-3 gap-4 flex">
				{props.tags.map((tag) => (
					<Badge className="gap-1" key={tag.id}>
						<span className="text-indigo-400 text-[.75rem]">#</span>
						{tag.name}
					</Badge>
				))}
			</div>
		</section>
	);
};

export default BodyCard;
