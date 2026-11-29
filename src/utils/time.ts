export const nowInSeconds = () => Math.floor(Date.now() / 1000);

/**
 * A Date whose UTC fields read as the wall clock of a city that is `timezone`
 * seconds ahead of UTC. Read it only through getUTC* or a formatter in UTC.
 */
const toCityClock = (unixSeconds: number, timezone: number) => new Date((unixSeconds + timezone) * 1000);

const pad = (value: number) => String(value).padStart(2, '0');

/** "HH:mm" in the city's local time. */
export const formatLocalTime = (unixSeconds: number, timezone: number) => {
	const date = toCityClock(unixSeconds, timezone);
	return `${pad(date.getUTCHours())}:${pad(date.getUTCMinutes())}`;
};

/** Local hour of the day with minutes as a fraction, 0–24. */
export const localHour = (unixSeconds: number, timezone: number) => {
	const date = toCityClock(unixSeconds, timezone);
	return date.getUTCHours() + date.getUTCMinutes() / 60;
};

/** Local calendar date, YYYY-MM-DD. */
export const localDateKey = (unixSeconds: number, timezone: number) =>
	toCityClock(unixSeconds, timezone).toISOString().slice(0, 10);

const weekdayFormat = new Intl.DateTimeFormat('en-GB', {weekday: 'long', timeZone: 'UTC'});
const shortDateFormat = new Intl.DateTimeFormat('en-GB', {day: 'numeric', month: 'short', timeZone: 'UTC'});

/** "Monday" for a YYYY-MM-DD date key. */
export const formatWeekday = (dateKey: string) => weekdayFormat.format(new Date(`${dateKey}T00:00:00Z`));

/** "29 Nov" for a YYYY-MM-DD date key. */
export const formatShortDate = (dateKey: string) => shortDateFormat.format(new Date(`${dateKey}T00:00:00Z`));
