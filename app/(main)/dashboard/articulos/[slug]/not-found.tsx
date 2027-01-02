import { FileQuestion } from 'lucide-react';
import Link from 'next/link';

const ArticleNotFound = () => {
	return (
		<div className="mx-auto flex w-full max-w-md flex-col items-center gap-4 py-24 text-center">
			<FileQuestion className="size-10 text-light" aria-hidden="true" />
			<h1 className="font-heading text-2xl font-bold text-white">
				Artículo no encontrado
			</h1>
			<p className="text-sm leading-relaxed text-textCard">
				El artículo que buscas no existe, fue archivado o el enlace es
				incorrecto.
			</p>
			<Link
				href="/dashboard"
				className="mt-2 inline-flex items-center gap-2 rounded-md bg-button px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-button/80"
			>
				Volver al dashboard
			</Link>
		</div>
	);
};

export default ArticleNotFound;
