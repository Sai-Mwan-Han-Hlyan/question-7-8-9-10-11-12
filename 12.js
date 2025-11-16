let totalOutcomes = 0;
let sum10 = 0;

for (let d1 = 1; d1 <= 6; d1++) {
  for (let d2 = 1; d2 <= 6; d2++) {
    totalOutcomes++;
    if (d1 + d2 === 10) sum10++;
  }
}

console.log(
  `P(sum = 10) = ${sum10}/${totalOutcomes} = ${(sum10 / totalOutcomes).toFixed(
    4
  )}`
);
