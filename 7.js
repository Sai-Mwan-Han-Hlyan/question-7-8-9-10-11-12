function Calculate(x) {
  const initial = 5832;
  const remaining = initial * Math.pow(2 / 3, x);
  return remaining.toFixed(2);
}

console.log(`${Calculate(1)} liters will be left`);
console.log(`${Calculate(7)} liters will be left`);
console.log(`${Calculate(30)} liters will be left`);
