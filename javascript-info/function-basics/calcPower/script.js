const calcPow = (base, power) => base ** power;

const userInput = function () {
  const base = +prompt("Enter the base:", "");
  const power = +prompt("Enter the power:", "");
  return [base, power];
};

function main() {
  const [base, power] = userInput();

  if (base < 1) {
    alert("Invalid input.");
    return;
  }

  const result = calcPow(base, power);
  alert(`${base} to the power of ${power} is ${result} `);
}

main()