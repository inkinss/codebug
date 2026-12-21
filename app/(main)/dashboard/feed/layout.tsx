import { TabsLine } from '../../_components/layout/tabs-line';

const layout = ({ children }: { children: React.ReactNode }) => {
	return (
		<div>
			<TabsLine />
			<main className="py-5">{children}</main>
		</div>
	);
};

export default layout;
