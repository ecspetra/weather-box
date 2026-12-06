import {RefObject, useEffect, useRef} from 'react';

export const useClickOutside = <T extends HTMLElement>(ref: RefObject<T | null>, onOutside: () => void) => {
	const handlerRef = useRef(onOutside);

	useEffect(() => {
		handlerRef.current = onOutside;
	}, [onOutside]);

	useEffect(() => {
		const handlePointerDown = (event: PointerEvent) => {
			if (!ref.current?.contains(event.target as Node)) handlerRef.current();
		};
		document.addEventListener('pointerdown', handlePointerDown);
		return () => document.removeEventListener('pointerdown', handlePointerDown);
	}, [ref]);
};
