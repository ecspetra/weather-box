import React, {FC, KeyboardEvent, useEffect, useId, useRef, useState} from 'react';
import {useCitySearch} from '../../hooks/useCitySearch';
import {useAppSelector} from '../../store';
import {selectForecast} from '../../store/forecastSlice';
import {Coordinates, Place} from '../../types';
import './Header.scss';

type HeaderProps = {
	onLocate: () => void;
	onSelectPlace: (coords: Coordinates) => void;
};

const placeDetails = (place: Place) => [place.state, place.country].filter(Boolean).join(', ');

const Header: FC<HeaderProps> = ({onLocate, onSelectPlace}) => {
	const isForecastLoading = useAppSelector((state) => selectForecast(state).status === 'loading');
	const [query, setQuery] = useState('');
	const [isOpen, setIsOpen] = useState(false);
	const [activeIndex, setActiveIndex] = useState(-1);
	const {results, status, isActive} = useCitySearch(query);
	const rootRef = useRef<HTMLDivElement>(null);
	const inputRef = useRef<HTMLInputElement>(null);
	const id = useId();
	const inputId = `${id}-input`;
	const listId = `${id}-list`;
	const optionId = (idx: number) => `${id}-option-${idx}`;

	useEffect(() => setActiveIndex(-1), [results]);

	useEffect(() => {
		const handlePointerDown = (event: PointerEvent) => {
			if (!rootRef.current?.contains(event.target as Node)) setIsOpen(false);
		};
		document.addEventListener('pointerdown', handlePointerDown);
		return () => document.removeEventListener('pointerdown', handlePointerDown);
	}, []);

	const selectPlace = (place: Place) => {
		setIsOpen(false);
		setQuery('');
		inputRef.current?.blur();
		onSelectPlace({lat: place.lat, lon: place.lon});
	};

	const showList = isOpen && isActive;
	const hasResults = status === 'done' && results.length > 0;

	const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
		switch (event.key) {
			case 'ArrowDown':
				event.preventDefault();
				setIsOpen(true);
				setActiveIndex((prev) => Math.min(prev + 1, results.length - 1));
				break;
			case 'ArrowUp':
				event.preventDefault();
				setActiveIndex((prev) => Math.max(prev - 1, 0));
				break;
			case 'Enter': {
				const place = hasResults ? results[activeIndex] ?? results[0] : undefined;
				if (place) {
					event.preventDefault();
					selectPlace(place);
				}
				break;
			}
			case 'Escape':
				setIsOpen(false);
				break;
		}
	};

	return (
		<header className="header">
			<a className="header__logo" href="./">
				WeatherBox
			</a>

			<div className="search" ref={rootRef}>
				<label className="visually-hidden" htmlFor={inputId}>Search for a city</label>
				<svg className="search__icon" viewBox="0 0 20 20" aria-hidden="true">
					<circle cx="8.5" cy="8.5" r="5.75" fill="none" stroke="currentColor" strokeWidth="1.6" />
					<path d="M13 13l4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
				</svg>
				<input
					ref={inputRef}
					id={inputId}
					className="search__input"
					type="search"
					enterKeyHint="search"
					placeholder="Search a city"
					autoComplete="off"
					spellCheck={false}
					role="combobox"
					aria-expanded={showList && hasResults}
					aria-controls={listId}
					aria-autocomplete="list"
					aria-activedescendant={showList && activeIndex >= 0 ? optionId(activeIndex) : undefined}
					value={query}
					onChange={(event) => {
						setQuery(event.target.value);
						setIsOpen(true);
					}}
					onFocus={() => setIsOpen(true)}
					onKeyDown={handleKeyDown}
				/>
				{isForecastLoading && <span className="search__busy" aria-hidden="true" />}

				{showList && (
					<div className="search__panel" aria-live="polite">
						{status === 'loading' && <p className="search__state">Searching…</p>}
						{status === 'error' && <p className="search__state">Search is unavailable. Check your connection and try again.</p>}
						{status === 'done' && !results.length && (
							<p className="search__state">No cities match “{query.trim()}”. Check the spelling or try a nearby larger city.</p>
						)}
						{hasResults && (
							<ul className="search__list" id={listId} role="listbox" aria-label="Matching cities">
								{results.map((place, idx) => (
									<li
										key={`${place.lat},${place.lon}`}
										id={optionId(idx)}
										role="option"
										aria-selected={idx === activeIndex}
										className="search__option"
										onPointerEnter={() => setActiveIndex(idx)}
										// Keep focus in the input so the panel doesn't close before the click lands.
										onMouseDown={(event) => event.preventDefault()}
										onClick={() => selectPlace(place)}
									>
										<span className="search__option-name">{place.name}</span>
										<span className="search__option-meta">{placeDetails(place)}</span>
									</li>
								))}
							</ul>
						)}
					</div>
				)}
			</div>

			<button type="button" className="header__locate" onClick={onLocate} aria-label="Show weather for my location">
				<svg viewBox="0 0 20 20" aria-hidden="true">
					<circle cx="10" cy="10" r="6" fill="none" stroke="currentColor" strokeWidth="1.6" />
					<circle cx="10" cy="10" r="2" fill="currentColor" />
					<path d="M10 1.5v3M10 15.5v3M1.5 10h3M15.5 10h3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
				</svg>
				<span className="header__locate-label">My location</span>
			</button>
		</header>
	);
};

export default Header;
