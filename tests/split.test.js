const test = require('node:test');
const assert = require('node:assert');
const { split, toCents } = require('../docs/split.js');

const sum = a => a.reduce((x, y) => x + y, 0);

test('splits by hours when weights are equal', () => {
  assert.deepStrictEqual(split(10000, [{ hours: 6, weight: 1 }, { hours: 4, weight: 1 }]), [6000, 4000]);
});
test('role weights change the share', () => {
  assert.deepStrictEqual(split(9000, [{ hours: 5, weight: 2 }, { hours: 5, weight: 1 }]), [6000, 3000]);
});
test('always adds up exactly, even with awkward numbers', () => {
  const staff = [{ hours: 3.3, weight: 1 }, { hours: 7.1, weight: 1.5 }, { hours: 2, weight: 0.5 }];
  for (const t of [1, 2, 99, 10001, 123457]) assert.strictEqual(sum(split(t, staff)), t);
});
test('zero-hour staff get nothing and do not absorb rounding', () => {
  const r = split(100, [{ hours: 1, weight: 1 }, { hours: 0, weight: 1 }, { hours: 1, weight: 1 }, { hours: 1, weight: 1 }]);
  assert.strictEqual(r[1], 0); assert.strictEqual(sum(r), 100);
});
test('no hours or no tips gives zeros', () => {
  assert.deepStrictEqual(split(500, [{ hours: 0, weight: 1 }]), [0]);
  assert.deepStrictEqual(split(0, [{ hours: 4, weight: 1 }]), [0]);
});
test('toCents parses money', () => {
  assert.strictEqual(toCents('12.34'), 1234);
  assert.strictEqual(toCents('$1,050.5'), 105050);
  assert.strictEqual(toCents('abc'), 0);
  assert.strictEqual(toCents('-5'), 0);
});

const { totals } = require('../docs/split.js');
test('totals add up shifts per person within the date range', () => {
  const shifts = [
    { date: '2026-12-01', people: [{ name: 'Ana', hours: 6, cents: 12000 }, { name: 'Ben', hours: 4, cents: 8000 }] },
    { date: '2026-12-03', people: [{ name: ' ana ', hours: 5.5, cents: 10050 }, { name: 'Ben', hours: 0, cents: 0 }] },
    { date: '2026-12-09', people: [{ name: 'Ana', hours: 8, cents: 99999 }] },
  ];
  assert.deepStrictEqual(totals(shifts, '2026-12-01', '2026-12-07'), [
    { name: 'Ana', hours: 11.5, cents: 22050, shifts: 2 },
    { name: 'Ben', hours: 4, cents: 8000, shifts: 1 },
  ]);
  assert.strictEqual(totals(shifts).find(t => t.name === 'Ana').cents, 122049);
  assert.deepStrictEqual(totals([], '', ''), []);
});
