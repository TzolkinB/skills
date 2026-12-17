export function withTax(cents, rate) {
  return Math.round(cents * (1 + rate));
}

export function format(cents) {
  return `$${(cents / 100).toFixed(2)}`;
}
