'use client';

import { Button } from '@/components/ui/button';

type PublishActionsProps = {
	onPublish: () => void;
	onSaveDraft: () => void;
	isPending?: boolean;
};

const PublishActions = ({
	onPublish,
	onSaveDraft,
	isPending = false,
}: PublishActionsProps) => {
	return (
		<div className="flex flex-col-reverse gap-3 border-t border-white/10 pt-6 sm:flex-row sm:justify-end">
			<Button
				type="button"
				variant="outline"
				onClick={onSaveDraft}
				disabled={isPending}
				className="border-input bg-button text-white hover:bg-button/70 hover:text-white"
			>
				Guardar borrador
			</Button>
			<Button
				type="button"
				onClick={onPublish}
				disabled={isPending}
				className="bg-span text-background hover:bg-white"
			>
				Publicar
			</Button>
		</div>
	);
};

export default PublishActions;
