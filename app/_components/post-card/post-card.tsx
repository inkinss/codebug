import Link from 'next/link';
import BodyCard from './body-card';
import FooterCard from './footer-card';
import HeaderCard from './header-card';

type PostCardTag = {
	id: string;
	name: string;
};

type PostCardProps = {
	href: string;
	pathLabel: string;
	title: string;
	excerpt: string;
	tags: PostCardTag[];
	author: {
		name: string;
		image: string | null;
	};
	readingTimeMinutes: number;
	viewCount: number;
};

const compactNumber = new Intl.NumberFormat('en-US', {
	notation: 'compact',
	maximumFractionDigits: 1,
});

const PostCard = (props: PostCardProps) => {
	return (
		<div className="group relative flex w-full flex-col bg-cardPost1 md:max-w-[48%]">
			<HeaderCard pathLabel={props.pathLabel} />
			<BodyCard excerpt={props.excerpt} tags={props.tags} title={props.title} />
			<FooterCard
				durationRead={`${props.readingTimeMinutes}min`}
				nameAuthor={props.author.name}
				numberViewer={compactNumber.format(props.viewCount).toLowerCase()}
				urlAvatar={props.author.image}
			/>
			{/* Enlace superpuesto: hace clickeable toda la tarjeta. El botón
			    del popover queda por encima (z-10 en HeaderCard). */}
			<Link
				href={props.href}
				className="absolute inset-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-span"
			>
				<span className="sr-only">{`Leer el artículo: ${props.title}`}</span>
			</Link>
		</div>
	);
};

export default PostCard;
