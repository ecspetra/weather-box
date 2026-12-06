import {useId, useMemo} from 'react';
import {CurrentConditions} from '../../types';
import {getConditionFacts} from '../../utils/forecast';
import {formatTemp} from '../../utils/units';
import {ErrorMessage, WeatherIcon} from '../ui';
import {FactStrip} from './FactStrip';
import {HeroPhoto} from './HeroPhoto';
import styles from './Hero.module.scss';

type HeroProps = {
	current: CurrentConditions;
	error: string | null;
	onRetry?: () => void;
};

export const Hero = ({current, error, onRetry}: HeroProps) => {
	const titleId = useId();
	const facts = useMemo(() => getConditionFacts(current), [current]);

	return (
		<section aria-labelledby={titleId} className={styles.hero}>
			<HeroPhoto src={current.photo} />

			{error && <ErrorMessage compact message={error} onRetry={onRetry} className={styles.error} />}

			<div className={styles.head}>
				<h1 id={titleId} className={styles.city}>
					{current.name}
					{current.country && <sup className={styles.country}>{current.country}</sup>}
				</h1>

				<div className={styles.now}>
					<p className={styles.temp}>
						{formatTemp(current.temp)}
						<span className="visually-hidden">C</span>
					</p>
					<div className={styles.condition}>
						<WeatherIcon code={current.icon} />
						<span className={styles.description}>{current.description}</span>
					</div>
				</div>
			</div>

			<FactStrip facts={facts} />
		</section>
	);
};
