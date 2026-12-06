// Tip-split math. Works in the browser (window.TipSplit) and in Node (module.exports).
(function (root) {
  // Split totalCents among staff by weight = hours * roleWeight.
  // Returns integer cents per person that always add up exactly to totalCents
  // (largest-remainder rounding, ties go to earlier rows).
  function split(totalCents, staff) {
    const weights = staff.map(s => Math.max(0, Number(s.hours) || 0) * Math.max(0, Number(s.weight) || 0));
    const sum = weights.reduce((a, b) => a + b, 0);
    if (!(totalCents > 0) || sum <= 0) return staff.map(() => 0);
    const exact = weights.map(w => (totalCents * w) / sum);
    const base = exact.map(Math.floor);
    let left = totalCents - base.reduce((a, b) => a + b, 0);
    const order = exact.map((e, i) => [e - base[i], i]).sort((a, b) => b[0] - a[0] || a[1] - b[1]);
    for (let k = 0; left > 0; k = (k + 1) % order.length) {
      if (weights[order[k][1]] > 0) { base[order[k][1]]++; left--; }
    }
    return base;
  }
  // Parse "12.34" style money into integer cents. Returns 0 for bad input.
  function toCents(v) {
    const n = Number(String(v).replace(/[^0-9.\-]/g, ''));
    return Number.isFinite(n) && n > 0 ? Math.round(n * 100) : 0;
  }
  // Add up saved shifts per person between two dates (YYYY-MM-DD, inclusive; empty = no limit).
  // shifts: [{date, people:[{name, hours, cents}]}]. Names match after trimming, ignoring case.
  // Returns [{name, hours, cents, shifts}] sorted by name.
  function totals(shifts, from, to) {
    const by = new Map();
    (shifts || []).forEach(sh => {
      if ((from && sh.date < from) || (to && sh.date > to)) return;
      (sh.people || []).forEach(p => {
        const name = String(p.name || '').trim();
        const hours = Number(p.hours) || 0, cents = Math.round(Number(p.cents) || 0);
        if (!name || (!hours && !cents)) return;
        const key = name.toLowerCase();
        const t = by.get(key) || { name, hours: 0, cents: 0, shifts: 0 };
        t.hours = Math.round((t.hours + hours) * 100) / 100; t.cents += cents; t.shifts++;
        by.set(key, t);
      });
    });
    return [...by.values()].sort((a, b) => a.name.localeCompare(b.name));
  }
  const api = { split, toCents, totals };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.TipSplit = api;
})(this);
