import { TRAIL_D, TRAIL_POINTS } from './layout';

// The browser can measure SVG paths for us:
//   path.getTotalLength()      -> how long the path is
//   path.getPointAtLength(d)   -> the x, y at distance d along it
// We use this to walk the hiker along the trail.

let path: SVGPathElement | null = null;

function trailPath(): SVGPathElement {
  if (!path) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('aria-hidden', 'true');
    svg.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
    path = document.createElementNS(ns, 'path');
    path.setAttribute('d', TRAIL_D);
    svg.appendChild(path);
    document.body.appendChild(svg);
  }
  return path;
}

export function trailLength() {
  return trailPath().getTotalLength();
}

export function pointAt(d: number) {
  const p = trailPath().getPointAtLength(d);
  return { x: p.x, y: p.y };
}

// For each camp, find how far along the trail it is
// (check many points and keep the closest one).
let cache: number[] | null = null;
export function campDistances(): number[] {
  if (cache) return cache;
  const total = trailLength();
  cache = TRAIL_POINTS.map((camp) => {
    let best = 0;
    let bestDist = Infinity;
    for (let d = 0; d <= total; d += 2) {
      const p = pointAt(d);
      const dist = (p.x - camp.x) ** 2 + (p.y - camp.y) ** 2;
      if (dist < bestDist) {
        bestDist = dist;
        best = d;
      }
    }
    return best;
  });
  return cache;
}
