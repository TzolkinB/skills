export function refund(order, amount) {
  if (amount > order.total) throw new Error('too much');
  return { lines: 1, total: amount };
}
