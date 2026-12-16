export function total(items) {
  return items.reduce((sum, i) => sum + i.price * i.qty, 0);
}

export function receipt(items) {
  return { lines: items.length, total: total(items) };
}
