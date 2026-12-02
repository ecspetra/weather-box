import clsx from 'clsx';
import {useImageLoad} from '../../hooks/useImageLoad';
import {Loader} from '../ui';
import styles from './HeroPhoto.module.scss';

type HeroPhotoProps = {
	src: string;
};

export const HeroPhoto = ({src}: HeroPhotoProps) => {
	const {isLoaded, imageProps} = useImageLoad(src);

	return (
		<>
			<div className={styles.photo}>
				<img key={src} src={src} alt="" {...imageProps} className={clsx(styles.image, isLoaded && styles.loaded)} />
			</div>
			{!isLoaded && (
				<span className={styles.loading}>
					<Loader label="Loading photo" tone="light" />
				</span>
			)}
		</>
	);
};
