import {useCallback, useState} from 'react';

export const useImageLoad = (src: string | null | undefined) => {
	const [settledSrc, setSettledSrc] = useState<string | null>(null);
	const settle = useCallback(() => setSettledSrc(src ?? null), [src]);

	return {
		isLoaded: Boolean(src) && settledSrc === src,
		imageProps: {onLoad: settle, onError: settle},
	};
};
