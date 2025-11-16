const totalStudents = 40;
const football = 18;
const basketball = 15;
const neither = 12;

const atLeastOne = totalStudents - neither;

const both = football + basketball - atLeastOne;

const basketballOnly = basketball - both;

const probability = basketballOnly / totalStudents;

console.log(
  `Probability that a student plays basketball but not football = ${probability} (${(
    probability * 100
  ).toFixed(2)}%)`
);
