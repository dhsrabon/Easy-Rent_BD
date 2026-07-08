const DEFAULT_BACKEND_URL = 'https://easy-rent-bd-server.vercel.app';

export const BACKEND_URL =
	process.env.NEXT_PUBLIC_BACKEND_URL ||
	process.env.BACKEND_URL ||
	DEFAULT_BACKEND_URL;

export const apiUrl = (path) => {
	const normalizedPath = path.startsWith('/') ? path : `/${path}`;
	return `${BACKEND_URL}${normalizedPath}`;
};
