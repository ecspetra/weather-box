import React, {FC} from 'react';
import './Loader.scss';

type LoaderProps = {
	label?: string;
};

const Loader: FC<LoaderProps> = ({label = 'Loading'}) => (
	<span className="loader" role="status">
		<span className="loader__ring" aria-hidden="true" />
		<span className="loader__label">{label}</span>
	</span>
);

export default Loader;
