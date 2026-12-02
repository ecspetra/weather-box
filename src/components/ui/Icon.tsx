import type {ReactNode, SVGProps} from 'react';

export type IconProps = Omit<SVGProps<SVGSVGElement>, 'width' | 'height'> & {
	size?: number;
};

const createIcon = (name: string, viewBox: string, shapes: ReactNode, strokeWidth = 1.6) => {
	const Icon = ({size = 16, ...props}: IconProps) => (
		<svg
			viewBox={viewBox}
			width={size}
			height={size}
			fill="none"
			stroke="currentColor"
			strokeWidth={strokeWidth}
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden="true"
			focusable="false"
			style={{flex: 'none'}}
			{...props}
		>
			{shapes}
		</svg>
	);
	Icon.displayName = name;
	return Icon;
};

export const SearchIcon = createIcon(
	'SearchIcon',
	'0 0 20 20',
	<>
		<circle cx="8.5" cy="8.5" r="5.75" />
		<path d="M13 13l4.5 4.5" />
	</>,
);

export const LocateIcon = createIcon(
	'LocateIcon',
	'0 0 20 20',
	<>
		<circle cx="10" cy="10" r="6" />
		<circle cx="10" cy="10" r="2" fill="currentColor" stroke="none" />
		<path d="M10 1.5v3M10 15.5v3M1.5 10h3M15.5 10h3" />
	</>,
);

export const CloseIcon = createIcon('CloseIcon', '0 0 16 16', <path d="M4 4l8 8M12 4l-8 8" />);

export const ArrowRightIcon = createIcon('ArrowRightIcon', '0 0 16 16', <path d="M3 8h10M9 4l4 4-4 4" />);

export const WindIcon = createIcon('WindIcon', '0 0 16 16', <path d="M2 6h8a2 2 0 1 0-2-2M2 10h10a2 2 0 1 1-2 2" />, 1.4);

export const DropIcon = createIcon('DropIcon', '0 0 16 16', <path d="M8 2.5S4 7 4 9.5a4 4 0 0 0 8 0C12 7 8 2.5 8 2.5z" />, 1.4);
