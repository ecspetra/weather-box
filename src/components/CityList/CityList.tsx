import React, {FC} from 'react';
import classNames from 'classnames';
import {useNow} from '../../hooks/useNow';
import {useAppSelector} from '../../store';
import {selectCities} from '../../store/citiesSlice';
import {CitySummary, Coordinates} from '../../types';
import CityCard from '../CityCard/CityCard';
import Loader from '../Loader/Loader';
import './CityList.scss';

type CityListProps = {
	onSelectCity: (coords: Coordinates) => void;
};

const COLUMNS = 3;

/**
 * Collage: cities are dealt into three columns. Cards inside a column have
 * different heights, but every column fills the same total height, so the
 * block has no vertical gaps and a straight bottom edge.
 */
const CityList: FC<CityListProps> = ({onSelectCity}) => {
	const {status, items} = useAppSelector(selectCities);
	const now = useNow();

	if (status === 'failed') {
		return <p className="fetch-error" role="alert">Other cities are unavailable right now.</p>;
	}
	if (status !== 'succeeded') {
		return <div className="cities__loading"><Loader label="Loading other cities" /></div>;
	}

	const columns: CitySummary[][] = Array.from({length: COLUMNS}, () => []);
	items.forEach((city, idx) => columns[idx % COLUMNS].push(city));
	// On phones the collage becomes a two-column grid; an odd last card spans the row.
	const wideId = items.length % 2 === 1 ? items[items.length - 1].id : null;

	return (
		<section className="cities" aria-labelledby="cities-title">
			<h2 className="section-title" id="cities-title">Elsewhere right now</h2>
			<div className="cities__collage">
				{columns.map((column, colIdx) => (
					<ul key={colIdx} className="cities__column">
						{column.map((city) => (
							<li key={city.id} className={classNames('cities__item', {'is-wide': city.id === wideId})}>
								<CityCard city={city} now={now} onSelect={onSelectCity} />
							</li>
						))}
					</ul>
				))}
			</div>
		</section>
	);
};

export default CityList;
