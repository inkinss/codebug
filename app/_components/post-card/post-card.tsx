import BodyCard from './body-card';
import FooterCard from './footer-card';
import HeaderCard from './header-card';

type PostCardTag = {
	id: string;
	name: string;
};

type PostCardProps = {
	url: string;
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
		<div className="flex flex-col w-full md:max-w-[48%] bg-cardPost1">
			<HeaderCard url={props.url} />
			<BodyCard excerpt={props.excerpt} tags={props.tags} title={props.title} />
			<FooterCard
				durationRead={`${props.readingTimeMinutes}min`}
				nameAuthor={props.author.name}
				numberViewer={compactNumber.format(props.viewCount).toLowerCase()}
				urlAvatar={props.author.image}
			/>
		</div>
	);
};

export default PostCard;
