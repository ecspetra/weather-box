import {type KeyboardEvent, useCallback, useEffect, useId, useRef, useState} from 'react';
import {useCitySearch} from '../../hooks/useCitySearch';
import clsx from 'clsx';
import {useClickOutside} from '../../hooks/useClickOutside';
import {Coordinates, Place} from '../../types';
import {SearchIcon, Spinner} from '../ui';
import styles from './CitySearch.module.scss';

type CitySearchProps = {
	onSelect: (coords: Coordinates) => void;
	isBusy?: boolean;
	className?: string;
};

const formatPlaceDetails = (place: Place) => [place.state, place.country].filter(Boolean).join(', ');

const placeKey = (place: Place) => `${place.name}|${place.state ?? ''}|${place.country}|${place.lat},${place.lon}`;

export const CitySearch = ({onSelect, isBusy = false, className}: CitySearchProps) => {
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

	const close = useCallback(() => setIsOpen(false), []);
	useClickOutside(rootRef, close);

	useEffect(() => {
		setActiveIndex(-1);
	}, [results]);

	const trimmedQuery = query.trim();
	const options = status === 'done' ? results : [];
	const isPanelVisible = isOpen && isActive;
	const isListVisible = isPanelVisible && options.length > 0;

	const statusMessage = (() => {
		if (!isActive) return '';
		if (status === 'loading') return 'Searching…';
		if (status === 'error') return 'Search is unavailable. Check your connection and try again.';
		if (status === 'done' && !results.length) {
			return `No cities match “${trimmedQuery}”. Check the spelling or try a nearby larger city.`;
		}
		return '';
	})();

	const announcement = status === 'done' && results.length
		? `${results.length} ${results.length === 1 ? 'city' : 'cities'} found`
		: statusMessage;

	const selectPlace = (place: Place) => {
		setIsOpen(false);
		setQuery('');
		inputRef.current?.blur();
		onSelect({lat: place.lat, lon: place.lon});
	};

	const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
		switch (event.key) {
			case 'ArrowDown':
				event.preventDefault();
				setIsOpen(true);
				setActiveIndex((prev) => Math.min(prev + 1, options.length - 1));
				break;
			case 'ArrowUp':
				event.preventDefault();
				setActiveIndex((prev) => Math.max(prev - 1, 0));
				break;
			case 'Enter': {
				const place = options[activeIndex] ?? options[0];
				if (place) {
					event.preventDefault();
					selectPlace(place);
				}
				break;
			}
			case 'Escape':
				if (isPanelVisible) setIsOpen(false);
				else setQuery('');
				break;
			case 'Tab':
				setIsOpen(false);
				break;
		}
	};

	return (
		<div ref={rootRef} className={clsx(styles.search, className)}>
			<label className="visually-hidden" htmlFor={inputId}>
				Search for a city
			</label>
			<SearchIcon className={styles.icon} />
			<input
				ref={inputRef}
				id={inputId}
				type="search"
				enterKeyHint="search"
				placeholder="Search a city"
				autoComplete="off"
				spellCheck={false}
				role="combobox"
				aria-expanded={isListVisible}
				aria-controls={isListVisible ? listId : undefined}
				aria-autocomplete="list"
				aria-activedescendant={isListVisible && activeIndex >= 0 ? optionId(activeIndex) : undefined}
				value={query}
				onChange={(event) => {
					setQuery(event.target.value);
					setIsOpen(true);
				}}
				onFocus={() => setIsOpen(true)}
				onKeyDown={handleKeyDown}
				className={styles.input}
			/>
			{isBusy && <Spinner size="sm" tone="accent" className={styles.busy} />}

			<p className="visually-hidden" aria-live="polite">
				{announcement}
			</p>

			{isPanelVisible && (statusMessage || isListVisible) && (
				<div className={styles.panel}>
					{statusMessage && <p className={styles.state}>{statusMessage}</p>}
					{isListVisible && (
						<ul id={listId} role="listbox" aria-label="Matching cities" className={styles.list}>
							{options.map((place, idx) => (
								<li
									key={placeKey(place)}
									id={optionId(idx)}
									role="option"
									aria-selected={idx === activeIndex}
									onPointerEnter={() => setActiveIndex(idx)}
									onMouseDown={(event) => event.preventDefault()}
									onClick={() => selectPlace(place)}
									className={styles.option}
								>
									<span className={styles.optionName}>{place.name}</span>
									<span className={styles.optionMeta}>{formatPlaceDetails(place)}</span>
								</li>
							))}
						</ul>
					)}
				</div>
			)}
		</div>
	);
};
