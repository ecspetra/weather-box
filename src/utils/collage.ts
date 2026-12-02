export const distributeIntoColumns = <T>(items: T[], columnCount: number): T[][] => {
	const columns: T[][] = Array.from({length: columnCount}, () => []);
	items.forEach((item, idx) => columns[idx % columnCount].push(item));
	return columns;
};
