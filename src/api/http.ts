export class HttpError extends Error {
	constructor(public readonly status: number, message: string) {
		super(message);
		this.name = 'HttpError';
	}
}

/** Fetches JSON and throws on network errors and non-2xx responses. */
export const getJson = async <T>(url: string | URL, init?: RequestInit): Promise<T> => {
	const response = await fetch(url, init);
	if (!response.ok) throw new HttpError(response.status, `Request failed with status ${response.status}`);
	return response.json() as Promise<T>;
};
