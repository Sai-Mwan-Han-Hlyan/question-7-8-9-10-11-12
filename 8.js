const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function printInvertedPyramid(n) {
  for (let i = n; i >= 1; i--) {
    let spaces = " ".repeat(n - i);

    let stars = "*".repeat(2 * i - 1);

    console.log(spaces + stars);
  }
}

rl.question("Enter the number of rows: ", (input) => {
  const rows = parseInt(input);

  if (isNaN(rows) || rows <= 0) {
    console.log("Please enter a valid positive number!");
  } else {
    printInvertedPyramid(rows);
  }

  rl.close();
});
