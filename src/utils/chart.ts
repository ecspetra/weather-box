export type Point = readonly [x: number, y: number];

export const smoothPath = (points: readonly Point[]) =>
	points
		.map(([x, y], i) => {
			if (i === 0) return `M ${x} ${y}`;
			const [x0, y0] = points[Math.max(i - 2, 0)];
			const [x1, y1] = points[i - 1];
			const [x3, y3] = points[Math.min(i + 1, points.length - 1)];
			const c1 = [x1 + (x - x0) / 6, y1 + (y - y0) / 6];
			const c2 = [x - (x3 - x1) / 6, y - (y3 - y1) / 6];
			return `C ${c1[0]} ${c1[1]} ${c2[0]} ${c2[1]} ${x} ${y}`;
		})
		.join(' ');

export const areaUnder = (curve: string, points: readonly Point[], baseline: number) => {
	if (!points.length) return '';
	const first = points[0];
	const last = points[points.length - 1];
	return `${curve} L ${last[0]} ${baseline} L ${first[0]} ${baseline} Z`;
};

export const toSvgId = (reactId: string) => reactId.replace(/[^a-zA-Z0-9_-]/g, '');
