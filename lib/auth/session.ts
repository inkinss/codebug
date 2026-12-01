import 'server-only';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { cache } from 'react';
import { auth } from '../auth';

export const getSession = cache(async () => {
	return auth.api.getSession({ headers: await headers() });
});

export const getCurrentUser = cache(async () => {
	const session = await getSession();
	return session?.user ?? null;
});

export const requireUser = async () => {
	const user = await getCurrentUser();
	if (!user) redirect('/sign-in');
	return user;
};
