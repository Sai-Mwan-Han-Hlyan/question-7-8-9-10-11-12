function factorial(n) {
  return n <= 1 ? 1 : n * factorial(n - 1);
}

function combinations(n, r) {
  return factorial(n) / (factorial(r) * factorial(n - r));
}

const oranges = 6;
const mangosteens = 3;
const mangoes = 1;

const totalFruits = oranges + mangosteens + mangoes;

const totalWays = combinations(totalFruits, 3);

const favorableWays = oranges * mangosteens * mangoes;

const probability = favorableWays / totalWays;

console.log(
  `Probability = ${probability} (${(probability * 100).toFixed(2)}%)`
);
