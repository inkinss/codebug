const layout = ({ children }: { children: React.ReactNode }) => {
	return (
		<div className="flex mx-auto flex-col md:flex-row items-center justify-center w-full h-svh max-w-10/12">
			{children}
		</div>
	);
};

export default layout;
