(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.MathGames = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  function valid(value, min, max, name) {
    if (!Number.isFinite(value) || value < min || value > max) throw new RangeError(name);
    return value;
  }
  function area(diameter) {
    return Math.PI * Math.pow(valid(diameter, 0, 1e6, 'diameter') / 2, 2);
  }
  function pizzaCompare(bigDiameter, smallDiameter) {
    const big = area(bigDiameter), small = 2 * area(smallDiameter);
    const difference = small - big;
    return { big, small, difference, winner: Math.abs(difference) < 1e-8 ? 'equal' : difference < 0 ? 'big' : 'small' };
  }
  function gcd(a, b) { while (b !== 0) { const t = a % b; a = b; b = t; } return Math.abs(a); }
  function fraction(selected, total) {
    if (!Number.isInteger(total) || total < 1 || !Number.isInteger(selected) || selected < 0 || selected > total) throw new RangeError('fraction');
    const divisor = gcd(selected, total);
    return { n: selected, d: total, rn: selected / divisor, rd: total / divisor, percent: 100 * selected / total };
  }
  function discounts(price, first, second) {
    valid(price, 0, 1e6, 'price');
    valid(first, 0, 100, 'first');
    valid(second, 0, 100, 'second');
    const afterFirst = price * (1 - first / 100);
    const final = afterFirst * (1 - second / 100);
    const effective = 100 * (1 - (1 - first / 100) * (1 - second / 100));
    return { price, afterFirst, final, saving: price - final, effective };
  }
  return { area, pizzaCompare, fraction, discounts };
});
