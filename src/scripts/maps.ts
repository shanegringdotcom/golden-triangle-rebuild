import 'maplibre-gl/dist/maplibre-gl.css';

type WP = { name: string; lat: number; lng: number; overnight?: boolean };
type Route = { slug: string; name: string; style?: string; days?: number; waypoints: WP[] };
type Data = { routes: Route[]; mode: 'single' | 'network'; theme: 'paper' | 'ink'; days?: [number, number][] };

const STYLE_URL = 'https://tiles.openfreemap.org/styles/positron';

const PALETTE = {
  paper: { bg: '#e8ddc7', land2: '#ddd0b4', water: '#a9b5ad', road: '#f6efe0', road2: '#cdbf9f', label: '#2a241e', halo: '#e8ddc7', border: '#b8431c', route: '#b8431c', dim: '#8c2f11' },
  ink: { bg: '#1d1915', land2: '#24201b', water: '#2c3431', road: '#3a332b', road2: '#2e2923', label: '#cfc4ae', halo: '#1d1915', border: '#d9a43d', route: '#e0552a', dim: '#7a3a22' },
};

// Catmull-Rom smoothing so a stop-to-stop route reads like a road, not a ruler.
function smooth(pts: [number, number][], seg = 10): [number, number][] {
  if (pts.length < 3) return pts;
  const out: [number, number][] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    for (let t = 0; t < seg; t++) {
      const s = t / seg, s2 = s * s, s3 = s2 * s;
      const f = (a: number, b: number, c: number, d: number) =>
        0.5 * (2 * b + (-a + c) * s + (2 * a - 5 * b + 4 * c - d) * s2 + (-a + 3 * b - 3 * c + d) * s3);
      out.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
}

function recolour(map: any, theme: 'paper' | 'ink') {
  const c = PALETTE[theme];
  for (const l of map.getStyle().layers) {
    const id: string = l.id;
    try {
      if (l.type === 'background') map.setPaintProperty(id, 'background-color', c.bg);
      else if (l.type === 'fill') {
        if (/water|ocean|lake|river/.test(id)) map.setPaintProperty(id, 'fill-color', c.water);
        else if (/park|wood|forest|grass|landcover|landuse/.test(id)) map.setPaintProperty(id, 'fill-color', c.land2);
        else if (/building/.test(id)) map.setLayoutProperty(id, 'visibility', 'none');
        else map.setPaintProperty(id, 'fill-color', c.land2);
      } else if (l.type === 'line') {
        if (/water|river|stream|canal/.test(id)) map.setPaintProperty(id, 'line-color', c.water);
        else if (/boundary|admin/.test(id)) {
          map.setPaintProperty(id, 'line-color', c.border);
          map.setPaintProperty(id, 'line-opacity', 0.55);
        } else if (/motorway|trunk|primary|major/.test(id)) map.setPaintProperty(id, 'line-color', c.road);
        else if (/road|street|highway|bridge|tunnel|path|track/.test(id)) map.setPaintProperty(id, 'line-color', c.road2);
        else if (/rail/.test(id)) map.setLayoutProperty(id, 'visibility', 'none');
      } else if (l.type === 'symbol') {
        if (/poi|housenumber|shield|oneway/.test(id)) map.setLayoutProperty(id, 'visibility', 'none');
        else {
          map.setPaintProperty(id, 'text-color', c.label);
          map.setPaintProperty(id, 'text-halo-color', c.halo);
        }
      }
    } catch {
      /* layer without that property */
    }
  }
}

async function mount(el: HTMLElement) {
  const data: Data = JSON.parse(el.querySelector('.rm-data')!.textContent || '{}');
  const canvas = el.querySelector<HTMLElement>('.rm-canvas')!;
  const { default: maplibregl } = await import('maplibre-gl');
  const c = PALETTE[data.theme];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const all = data.routes.flatMap((r) => r.waypoints);
  const bounds = new maplibregl.LngLatBounds();
  all.forEach((p) => bounds.extend([p.lng, p.lat]));

  const map = new maplibregl.Map({
    container: canvas,
    style: STYLE_URL,
    bounds,
    fitBoundsOptions: { padding: { top: 60, bottom: 60, left: 50, right: 50 } },
    attributionControl: { compact: true },
    cooperativeGestures: !data.days,
    interactive: !data.days,
    maxZoom: 13,
    minZoom: 5,
    dragRotate: false,
    pitchWithRotate: false,
  });
  if (!data.days) map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right');
  canvas.removeAttribute('aria-hidden');

  const pad = { top: 60, bottom: 60, left: 50, right: 50 };
  const fitTo = (routes: Route[], animate: boolean) => {
    const b = new maplibregl.LngLatBounds();
    routes.flatMap((r) => r.waypoints).forEach((p) => b.extend([p.lng, p.lat]));
    if (!b.isEmpty()) map.fitBounds(b, { padding: pad, duration: animate && !reduce ? 700 : 0, maxZoom: 10 });
  };

  map.on('load', () => {
    map.resize();
    fitTo(data.routes, false);
    recolour(map, data.theme);
    const features = data.routes.map((r) => ({
      type: 'Feature' as const,
      id: data.routes.indexOf(r),
      properties: { slug: r.slug, name: r.name, style: r.style || '', days: r.days || 0 },
      geometry: { type: 'LineString' as const, coordinates: smooth(r.waypoints.map((p) => [p.lng, p.lat] as [number, number])) },
    }));
    map.addSource('routes', { type: 'geojson', data: { type: 'FeatureCollection', features } });
    map.addLayer({
      id: 'routes-casing', type: 'line', source: 'routes',
      layout: { 'line-join': 'round', 'line-cap': 'round' },
      paint: { 'line-color': c.halo, 'line-width': data.mode === 'single' ? 9 : 4, 'line-opacity': data.mode === 'single' ? 0.9 : 0.5 },
    });
    map.addLayer({
      id: 'routes', type: 'line', source: 'routes',
      layout: { 'line-join': 'round', 'line-cap': 'round' },
      paint: {
        'line-color': ['case', ['boolean', ['feature-state', 'hot'], false], '#d9a43d', c.route],
        'line-width': data.mode === 'single' ? 4.5 : ['case', ['boolean', ['feature-state', 'hot'], false], 5, 2],
        'line-opacity': data.mode === 'single' ? 1 : ['case', ['boolean', ['feature-state', 'hot'], false], 1, 0.62],
      },
    });

    if (data.mode === 'single') {
      const r = data.routes[0];
      let night = 0;
      const seen = new Set<string>();
      const pins: { i: number; el: HTMLElement }[] = [];
      r.waypoints.forEach((w, i) => {
        const isStart = i === 0;
        const isEnd = i === r.waypoints.length - 1;
        if (isEnd && w.name === r.waypoints[0].name) return;
        const key = w.name + (w.overnight ? '#n' : '');
        if (seen.has(key) && !w.overnight) return;
        seen.add(key);
        const pin = document.createElement('div');
        if (w.overnight) { night++; pin.className = 'rm-pin'; pin.textContent = 'N' + night; }
        else if (isStart) { pin.className = 'rm-pin start'; pin.textContent = 'GO'; }
        else { pin.className = 'rm-pin small'; }
        pin.title = w.name;
        if (data.days) {
          const lbl = document.createElement('span');
          lbl.className = 'rm-lbl';
          lbl.textContent = w.name.replace(/\s*\(.*\)\s*$/, '');
          pin.appendChild(lbl);
          pins.push({ i, el: pin });
        }
        new maplibregl.Marker({ element: pin })
          .setLngLat([w.lng, w.lat])
          .setPopup(new maplibregl.Popup({ offset: 14, closeButton: false }).setText(w.overnight ? `Night ${night} · ${w.name}` : w.name))
          .addTo(map);
      });
      if (data.days) {
        // itinerary tour: highlight one day's leg as the reader scrolls
        map.addSource('day', { type: 'geojson', data: { type: 'FeatureCollection', features: [] } });
        map.addLayer({ id: 'day-glow', type: 'line', source: 'day', layout: { 'line-join': 'round', 'line-cap': 'round' }, paint: { 'line-color': '#d9a43d', 'line-width': 14, 'line-opacity': 0.25, 'line-blur': 4 } });
        map.addLayer({ id: 'day-line', type: 'line', source: 'day', layout: { 'line-join': 'round', 'line-cap': 'round' }, paint: { 'line-color': '#d9a43d', 'line-width': 6 } });
        map.setPaintProperty('routes', 'line-opacity', 0.45);
        const daySrc: any = map.getSource('day');
        // per-day road, measured so the bike can ride it at an even pace
        const legs = data.days!.map(([a, b]) => {
          const pts = smooth(r.waypoints.slice(a, b + 1).map((p) => [p.lng, p.lat] as [number, number]), 14);
          const cum = [0];
          for (let k = 1; k < pts.length; k++) cum.push(cum[k - 1] + Math.hypot(pts[k][0] - pts[k - 1][0], (pts[k][1] - pts[k - 1][1]) * 1.05));
          return { pts, cum, len: cum[cum.length - 1] };
        });
        const bikeEl = document.createElement('div');
        bikeEl.className = 'rm-bike';
        bikeEl.innerHTML = '<svg viewBox="0 0 64 40" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="14" cy="29" r="8"/><circle cx="51" cy="29" r="8"/><path d="M14 29 24 20h15l12 9M39 20l4-9h5M44 11l-3-3"/></g><path fill="currentColor" d="M20 15h17l5 6H24z"/><circle cx="31" cy="5" r="4" fill="currentColor"/><path fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" d="M30 10l-3 9h9l4 6M30 11l9 2"/></svg>';
        bikeEl.title = 'You are here';
        const bike = new maplibregl.Marker({ element: bikeEl, anchor: 'bottom' }).setLngLat(r.waypoints[0] ? [r.waypoints[0].lng, r.waypoints[0].lat] : [0, 0]).addTo(map);
        const feat = (c: [number, number][]) => ({ type: 'FeatureCollection', features: c.length > 1 ? [{ type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: c } }] : [] });
        let shown = -1;
        const ride = (d: number, t: number) => {
          const leg = legs[d - 1];
          if (!leg) {
            const w = r.waypoints[0];
            bike.setLngLat([w.lng, w.lat]);
            daySrc.setData(feat([]));
            return;
          }
          const target = Math.max(0, Math.min(1, t)) * leg.len;
          let k = 1;
          while (k < leg.pts.length - 1 && leg.cum[k] < target) k++;
          const seg = leg.cum[k] - leg.cum[k - 1] || 1;
          const f = Math.max(0, Math.min(1, (target - leg.cum[k - 1]) / seg));
          const a = leg.pts[k - 1], b = leg.pts[k];
          const here: [number, number] = [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
          bike.setLngLat(here);
          if (Math.abs(b[0] - a[0]) > 1e-6) bikeEl.classList.toggle('west', b[0] < a[0]);
          daySrc.setData(feat([...leg.pts.slice(0, k), here]));
        };
        const show = (d: number) => {
          if (d === shown) return;
          shown = d;
          const span = data.days![d - 1];
          const lastPin = r.waypoints.length - 1;
          pins.forEach((p) => {
            const idx = p.i === 0 && span && span[1] === lastPin ? lastPin : p.i;
            p.el.classList.toggle('lit', !!span && idx >= span[0] && idx <= span[1]);
            p.el.classList.toggle('dim', !!span && !(idx >= span[0] && idx <= span[1]));
          });
          if (!span) { fitTo(data.routes, true); return; }
          const b = new maplibregl.LngLatBounds();
          r.waypoints.slice(span[0], span[1] + 1).forEach((p) => b.extend([p.lng, p.lat]));
          const wide = canvas.clientWidth > 520;
          map.fitBounds(b, { padding: wide ? { top: 100, bottom: 90, left: 90, right: 170 } : { top: 56, bottom: 36, left: 40, right: 110 }, duration: reduce ? 0 : 1100, maxZoom: 9.6 });
        };
        el.addEventListener('route:ride', ((ev: CustomEvent) => { show(Number(ev.detail.day) || 0); ride(Number(ev.detail.day) || 0, Number(ev.detail.t) || 0); }) as EventListener);
        show(Number(el.dataset.day) || 0);
        ride(Number(el.dataset.day) || 0, Number(el.dataset.t) || 0);
      }
      // draw-on animation
      else if (!reduce) {
        const full = features[0].geometry.coordinates;
        const src: any = map.getSource('routes');
        let i = 2;
        const step = Math.max(1, Math.round(full.length / 90));
        const tick = () => {
          i = Math.min(full.length, i + step);
          src.setData({ type: 'FeatureCollection', features: [{ ...features[0], geometry: { type: 'LineString', coordinates: full.slice(0, i) } }] });
          if (i < full.length) requestAnimationFrame(tick);
        };
        tick();
      }
    } else {
      let hot: number | null = null;
      const setHot = (id: number | null) => {
        if (hot !== null) map.setFeatureState({ source: 'routes', id: hot }, { hot: false });
        hot = id;
        if (id !== null) map.setFeatureState({ source: 'routes', id }, { hot: true });
      };
      map.on('mousemove', 'routes', (e: any) => { map.getCanvas().style.cursor = 'pointer'; setHot(e.features[0].id); });
      map.on('mouseleave', 'routes', () => { map.getCanvas().style.cursor = ''; setHot(null); });
      map.on('click', 'routes', (e: any) => {
        const p = e.features[0].properties;
        const a = document.createElement('div');
        a.innerHTML = `<strong></strong><br><a href="/trips/${p.slug}/">See the route →</a>`;
        a.querySelector('strong')!.textContent = p.name;
        new maplibregl.Popup({ closeButton: false }).setLngLat(e.lngLat).setDOMContent(a).addTo(map);
      });
      el.addEventListener('route:focus', ((ev: CustomEvent) => {
        const idx = data.routes.findIndex((r) => r.slug === ev.detail);
        setHot(idx >= 0 ? idx : null);
      }) as EventListener);
      el.addEventListener('route:filter', ((ev: CustomEvent) => {
        const slugs: string[] = ev.detail;
        const filter = slugs ? ['in', ['get', 'slug'], ['literal', slugs]] : null;
        map.setFilter('routes', filter as any);
        map.setFilter('routes-casing', filter as any);
        fitTo(slugs ? data.routes.filter((r) => slugs.includes(r.slug)) : data.routes, true);
      }) as EventListener);
    }
    el.classList.add('ready');
  });
  map.on('error', () => { /* keep the SVG fallback visible */ });
}

export function mountMaps() {
  const els = document.querySelectorAll<HTMLElement>('[data-routemap]:not([data-mounted])');
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        io.unobserve(e.target);
        mount(e.target as HTMLElement).catch(() => {});
      }
    },
    { rootMargin: '300px 0px' },
  );
  els.forEach((el) => { el.dataset.mounted = '1'; io.observe(el); });
}
