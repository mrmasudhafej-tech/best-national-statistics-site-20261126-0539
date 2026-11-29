// Small dependency-free SVG chart helpers. Every chart is drawn from the
// numbers in data.js at render time, so the picture always matches the table.

function esc(text) {
  return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;");
}

function niceMax(max) {
  const steps = [1, 2, 2.5, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000];
  for (const s of steps) if (s >= max) return s;
  return Math.ceil(max / 100) * 100;
}

// Horizontal bars with a value label at the end of each bar.
export function barChart(rows, opts) {
  const o = Object.assign({ width: 640, rowH: 30, labelW: 150, unit: "", decimals: 1 }, opts || {});
  const max = niceMax(Math.max(...rows.map((r) => r.value)));
  const plotW = o.width - o.labelW - 64;
  const height = rows.length * o.rowH + 14;
  let parts = [`<svg width="${o.width}" height="${height}" viewBox="0 0 ${o.width} ${height}" role="img" aria-label="${esc(o.aria || "bar chart")}">`];
  rows.forEach((r, i) => {
    const y = 8 + i * o.rowH;
    const w = Math.max(3, (r.value / max) * plotW);
    const fill = r.fill || (i % 2 ? "#0e7a5f" : "#14532d");
    parts.push(`<text x="0" y="${y + 15}" class="chart-label">${esc(r.label)}</text>`);
    parts.push(`<rect x="${o.labelW}" y="${y}" width="${w}" height="18" rx="3" fill="${fill}"/>`);
    parts.push(`<text x="${o.labelW + w + 7}" y="${y + 14}" class="chart-value">${r.value.toFixed(o.decimals)}${o.unit}</text>`);
  });
  parts.push("</svg>");
  return parts.join("");
}

// Vertical columns with a baseline and value labels on top.
export function columnChart(rows, opts) {
  const o = Object.assign({ width: 640, height: 260, unit: "%", decimals: 1 }, opts || {});
  const max = niceMax(Math.max(...rows.map((r) => r.value)));
  const base = o.height - 34;
  const top = 26;
  const slot = o.width / rows.length;
  const barW = Math.min(64, slot * 0.55);
  let parts = [`<svg width="${o.width}" height="${o.height}" viewBox="0 0 ${o.width} ${o.height}" role="img" aria-label="${esc(o.aria || "column chart")}">`];
  parts.push(`<line x1="8" y1="${base}" x2="${o.width - 8}" y2="${base}" class="chart-axis"/>`);
  rows.forEach((r, i) => {
    const h = ((r.value / max) * (base - top));
    const x = slot * i + (slot - barW) / 2;
    parts.push(`<rect x="${x}" y="${base - h}" width="${barW}" height="${h}" rx="3" fill="${r.fill || "#14532d"}"/>`);
    parts.push(`<text x="${slot * i + slot / 2}" y="${base - h - 6}" text-anchor="middle" class="chart-value">${r.value.toFixed(o.decimals)}${o.unit}</text>`);
    parts.push(`<text x="${slot * i + slot / 2}" y="${base + 18}" text-anchor="middle" class="chart-label">${esc(r.label)}</text>`);
  });
  parts.push("</svg>");
  return parts.join("");
}

// A simple line chart with dots, for a short time series.
export function lineChart(rows, opts) {
  const o = Object.assign({ width: 640, height: 260, unit: "%", decimals: 2 }, opts || {});
  const values = rows.map((r) => r.value);
  const lo = Math.floor(Math.min(...values) - 1);
  const hi = Math.ceil(Math.max(...values) + 0.5);
  const padL = 44, padR = 14, padT = 24, padB = 34;
  const plotW = o.width - padL - padR;
  const plotH = o.height - padT - padB;
  const x = (i) => padL + (rows.length === 1 ? plotW / 2 : (i / (rows.length - 1)) * plotW);
  const y = (v) => padT + ((hi - v) / (hi - lo)) * plotH;
  let parts = [`<svg width="${o.width}" height="${o.height}" viewBox="0 0 ${o.width} ${o.height}" role="img" aria-label="${esc(o.aria || "line chart")}">`];
  for (let g = 0; g <= 4; g++) {
    const gv = lo + ((hi - lo) * g) / 4;
    const gy = y(gv);
    parts.push(`<line x1="${padL}" y1="${gy}" x2="${o.width - padR}" y2="${gy}" class="chart-grid"/>`);
    parts.push(`<text x="${padL - 6}" y="${gy + 4}" text-anchor="end" class="chart-label">${gv.toFixed(0)}${o.unit}</text>`);
  }
  const points = rows.map((r, i) => `${x(i)},${y(r.value)}`).join(" ");
  parts.push(`<polyline points="${points}" fill="none" stroke="#b45309" stroke-width="3" stroke-linejoin="round"/>`);
  rows.forEach((r, i) => {
    parts.push(`<circle cx="${x(i)}" cy="${y(r.value)}" r="4.5" fill="#b45309" stroke="#fff" stroke-width="1.5"/>`);
    parts.push(`<text x="${x(i)}" y="${y(r.value) - 10}" text-anchor="middle" class="chart-value">${r.value.toFixed(o.decimals)}${o.unit}</text>`);
    parts.push(`<text x="${x(i)}" y="${o.height - 10}" text-anchor="middle" class="chart-label">${esc(r.label)}</text>`);
  });
  parts.push("</svg>");
  return parts.join("");
}

// Donut segments for shares that add to 100.
export function donutChart(rows, opts) {
  const o = Object.assign({ size: 300, thickness: 42 }, opts || {});
  const cx = o.size / 2, cy = o.size / 2, r = (o.size - o.thickness) / 2 - 4;
  const colors = ["#14532d", "#0e7a5f", "#b45309", "#2563eb", "#7c3aed", "#be185d", "#64748b", "#a16207"];
  let angle = -90;
  let parts = [`<svg width="${o.size}" height="${o.size}" viewBox="0 0 ${o.size} ${o.size}" role="img" aria-label="${esc(o.aria || "donut chart")}">`];
  rows.forEach((row, i) => {
    const sweep = (row.value / 100) * 360;
    const large = sweep > 180 ? 1 : 0;
    const a0 = (angle * Math.PI) / 180, a1 = ((angle + sweep) * Math.PI) / 180;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    parts.push(`<path d="M ${x0} ${y0} A ${r} ${r} 0 ${large} 1 ${x1} ${y1}" fill="none" stroke="${colors[i % colors.length]}" stroke-width="${o.thickness}"/>`);
    angle += sweep;
  });
  parts.push(`<text x="${cx}" y="${cy - 2}" text-anchor="middle" class="donut-centre">${esc(o.centre || "")}</text>`);
  parts.push(`<text x="${cx}" y="${cy + 18}" text-anchor="middle" class="chart-label">${esc(o.centreSub || "")}</text>`);
  parts.push("</svg>");
  return parts.join("");
}
