export const DEG = Math.PI / 180;
export const RAD = 180 / Math.PI;

export function toRad(deg: number): number {
  return deg * DEG;
}

export function toDeg(rad: number): number {
  return rad * RAD;
}

export function sinD(deg: number): number {
  return Math.sin(deg * DEG);
}

export function cosD(deg: number): number {
  return Math.cos(deg * DEG);
}

export function tanD(deg: number): number {
  return Math.tan(deg * DEG);
}

export function asinD(val: number): number {
  return Math.asin(Math.max(-1, Math.min(1, val))) * RAD;
}

export function acosD(val: number): number {
  return Math.acos(Math.max(-1, Math.min(1, val))) * RAD;
}

export function atanD(val: number): number {
  return Math.atan(val) * RAD;
}

export function roundTo(n: number, decimals = 2): number {
  const factor = Math.pow(10, decimals);
  return Math.round((n + Number.EPSILON) * factor) / factor;
}

/** Formats number with Spanish decimal comma for clean display */
export function fmtEs(n: number, decimals = 2): string {
  if (!Number.isFinite(n)) return '—';
  const rounded = roundTo(n, decimals);
  // Remove trailing zeros only when decimals === 0, otherwise keep clean fixed digits
  if (decimals === 0) return String(Math.round(rounded));
  return rounded.toFixed(decimals).replace('.', ',');
}

/** Formats number cleanly trimming unnecessary trailing zeros */
export function fmtClean(n: number, maxDecimals = 2): string {
  if (!Number.isFinite(n)) return '—';
  const rounded = roundTo(n, maxDecimals);
  return String(rounded).replace('.', ',');
}

/** Parses Spanish or standard numeric input (accepts comma or dot, strips spaces and units) */
export function parseUserNumber(raw: string): number | null {
  const cleaned = raw
    .trim()
    .replace(',', '.')
    .replace(/[°ºmMcCkK\s]+$/g, '');
  if (!cleaned || !/^-?\d+(\.\d+)?$/.test(cleaned)) {
    return null;
  }
  const value = Number(cleaned);
  return Number.isFinite(value) ? value : null;
}

export interface TriangleSolution {
  a: number;
  b: number;
  c: number;
  A: number;
  B: number;
  C: number;
  area: number;
  perimeter: number;
  circumradius: number;
}

/**
 * Solves triangle given two angles (A, B in degrees) and side a (opposite to A).
 */
export function solveAAL(A: number, B: number, a: number): TriangleSolution | null {
  const C = 180 - A - B;
  if (A <= 0 || B <= 0 || C <= 0 || a <= 0) return null;
  const b = (a * sinD(B)) / sinD(A);
  const c = (a * sinD(C)) / sinD(A);
  const area = 0.5 * a * b * sinD(C);
  const circumradius = a / (2 * sinD(A));
  return { a, b, c, A, B, C, area, perimeter: a + b + c, circumradius };
}

/**
 * Solves ambiguous SSA case given angle A (deg), opposite side a, and adjacent side b.
 * Returns 0, 1, or 2 valid TriangleSolutions.
 */
export function solveLLA(A: number, a: number, b: number): {
  solutions: TriangleSolution[];
  height: number;
  sinB: number;
} {
  const height = b * sinD(A);
  const sinB = (b * sinD(A)) / a;
  if (A <= 0 || A >= 180 || a <= 0 || b <= 0) {
    return { solutions: [], height, sinB };
  }
  if (sinB > 1 + 1e-6) {
    return { solutions: [], height, sinB };
  }
  const clampedSinB = Math.min(1, sinB);
  const B1 = asinD(clampedSinB);
  const solutions: TriangleSolution[] = [];

  // Primary solution
  const C1 = 180 - A - B1;
  if (C1 > 0.01) {
    const c1 = (a * sinD(C1)) / sinD(A);
    const area1 = 0.5 * a * b * sinD(C1);
    solutions.push({
      a,
      b,
      c: c1,
      A,
      B: B1,
      C: C1,
      area: area1,
      perimeter: a + b + c1,
      circumradius: a / (2 * sinD(A)),
    });
  }

  // Second (obtuse) solution if distinct and valid
  const B2 = 180 - B1;
  const C2 = 180 - A - B2;
  if (Math.abs(B2 - B1) > 0.2 && C2 > 0.01) {
    const c2 = (a * sinD(C2)) / sinD(A);
    const area2 = 0.5 * a * b * sinD(C2);
    solutions.push({
      a,
      b,
      c: c2,
      A,
      B: B2,
      C: C2,
      area: area2,
      perimeter: a + b + c2,
      circumradius: a / (2 * sinD(A)),
    });
  }

  return { solutions, height, sinB };
}

/**
 * Solves triangle given two sides (b, c) and included angle A (LAL).
 */
export function solveLAL(b: number, c: number, A: number): TriangleSolution | null {
  if (b <= 0 || c <= 0 || A <= 0 || A >= 180) return null;
  const aSq = b * b + c * c - 2 * b * c * cosD(A);
  if (aSq <= 0) return null;
  const a = Math.sqrt(aSq);
  const cosB = (a * a + c * c - b * b) / (2 * a * c);
  const B = acosD(cosB);
  const C = 180 - A - B;
  const area = 0.5 * b * c * sinD(A);
  const circumradius = a / (2 * sinD(A));
  return { a, b, c, A, B, C, area, perimeter: a + b + c, circumradius };
}

/**
 * Solves triangle given three sides (a, b, c) (LLL).
 */
export function solveLLL(a: number, b: number, c: number): TriangleSolution | null {
  if (a <= 0 || b <= 0 || c <= 0) return null;
  if (a + b <= c + 1e-6 || a + c <= b + 1e-6 || b + c <= a + 1e-6) return null;
  const A = acosD((b * b + c * c - a * a) / (2 * b * c));
  const B = acosD((a * a + c * c - b * b) / (2 * a * c));
  const C = 180 - A - B;
  const s = (a + b + c) / 2;
  const area = Math.sqrt(Math.max(0, s * (s - a) * (s - b) * (s - c)));
  const circumradius = a / (2 * sinD(A));
  return { a, b, c, A, B, C, area, perimeter: a + b + c, circumradius };
}

export interface Point2D {
  x: number;
  y: number;
}

/**
 * Projects a triangle (with base AB = c along x-axis, vertex C above) cleanly into an SVG viewport.
 * Returns pixel coordinates for A, B, C, circumcenter, circumradius, and scale factor.
 */
export function layoutTriangleSVG(
  a: number,
  b: number,
  c: number,
  A: number,
  viewW: number,
  viewH: number,
  padX = 64,
  padTop = 52,
  padBottom = 56
): {
  pA: Point2D;
  pB: Point2D;
  pC: Point2D;
  scale: number;
  circumcenter: Point2D;
  circumradiusPx: number;
} {
  // Math coordinates: A=(0,0), B=(c,0), C=(b*cosA, b*sinA)
  const rawA = { x: 0, y: 0 };
  const rawB = { x: c, y: 0 };
  const rawC = { x: b * cosD(A), y: b * sinD(A) };

  const minX = Math.min(rawA.x, rawB.x, rawC.x);
  const maxX = Math.max(rawA.x, rawB.x, rawC.x);
  const minY = Math.min(rawA.y, rawB.y, rawC.y);
  const maxY = Math.max(rawA.y, rawB.y, rawC.y);

  const width = Math.max(maxX - minX, 0.001);
  const height = Math.max(maxY - minY, 0.001);

  const availW = viewW - 2 * padX;
  const availH = viewH - padTop - padBottom;
  const scale = Math.min(availW / width, availH / height);

  const drawnW = width * scale;
  const drawnH = height * scale;
  const offsetX = padX + (availW - drawnW) / 2 - minX * scale;
  const offsetY = padTop + (availH - drawnH) / 2 + maxY * scale;

  const mapPt = (p: Point2D): Point2D => ({
    x: offsetX + p.x * scale,
    y: offsetY - p.y * scale,
  });

  const pA = mapPt(rawA);
  const pB = mapPt(rawB);
  const pC = mapPt(rawC);

  // Circumcenter in math coordinates
  const d = 2 * (rawA.x * (rawB.y - rawC.y) + rawB.x * (rawC.y - rawA.y) + rawC.x * (rawA.y - rawB.y));
  let circumcenter = { x: (pA.x + pB.x + pC.x) / 3, y: (pA.y + pB.y + pC.y) / 3 };
  let circumradiusPx = 0;
  if (Math.abs(d) > 1e-6) {
    const a2 = rawA.x * rawA.x + rawA.y * rawA.y;
    const b2 = rawB.x * rawB.x + rawB.y * rawB.y;
    const c2 = rawC.x * rawC.x + rawC.y * rawC.y;
    const ux = (a2 * (rawB.y - rawC.y) + b2 * (rawC.y - rawA.y) + c2 * (rawA.y - rawB.y)) / d;
    const uy = (a2 * (rawC.x - rawB.x) + b2 * (rawA.x - rawC.x) + c2 * (rawB.x - rawA.x)) / d;
    circumcenter = mapPt({ x: ux, y: uy });
    circumradiusPx = Math.hypot(circumcenter.x - pA.x, circumcenter.y - pA.y);
  }

  return { pA, pB, pC, scale, circumcenter, circumradiusPx };
}

/** Creates an SVG path for an interior angle arc at vertex V between rays to P1 and P2 */
export function describeAngleArc(
  v: Point2D,
  p1: Point2D,
  p2: Point2D,
  radius: number
): { path: string; labelPos: Point2D } {
  const a1 = Math.atan2(p1.y - v.y, p1.x - v.x);
  const a2 = Math.atan2(p2.y - v.y, p2.x - v.x);

  // Compute shortest angular sweep from a1 to a2
  let diff = a2 - a1;
  while (diff <= -Math.PI) diff += 2 * Math.PI;
  while (diff > Math.PI) diff -= 2 * Math.PI;

  const startX = v.x + radius * Math.cos(a1);
  const startY = v.y + radius * Math.sin(a1);
  const endX = v.x + radius * Math.cos(a1 + diff);
  const endY = v.y + radius * Math.sin(a1 + diff);

  const sweepFlag = diff >= 0 ? 1 : 0;
  const largeArcFlag = Math.abs(diff) > Math.PI ? 1 : 0;

  const midAngle = a1 + diff / 2;
  const labelDist = radius + 16;
  const labelPos = {
    x: v.x + labelDist * Math.cos(midAngle),
    y: v.y + labelDist * Math.sin(midAngle),
  };

  return {
    path: `M ${startX.toFixed(2)} ${startY.toFixed(2)} A ${radius} ${radius} 0 ${largeArcFlag} ${sweepFlag} ${endX.toFixed(2)} ${endY.toFixed(2)}`,
    labelPos,
  };
}

/** Offsets a label away from the opposite vertex of an edge (P1-P2) */
export function edgeLabelPos(p1: Point2D, p2: Point2D, opposite: Point2D, offset = 18): Point2D {
  const mx = (p1.x + p2.x) / 2;
  const my = (p1.y + p2.y) / 2;
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  const len = Math.hypot(dx, dy) || 1;
  // Normal candidate
  let nx = -dy / len;
  let ny = dx / len;
  // Ensure normal points away from opposite vertex
  const toOppX = opposite.x - mx;
  const toOppY = opposite.y - my;
  if (nx * toOppX + ny * toOppY > 0) {
    nx = -nx;
    ny = -ny;
  }
  return { x: mx + nx * offset, y: my + ny * offset };
}
