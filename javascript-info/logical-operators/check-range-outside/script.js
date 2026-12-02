let age = prompt("Enter your age.")

function variant1() {
  if (!(age >= 14 && age <= 90)) {
    alert("Age is not between 14 and 90.")
  } else {
    alert("Age is between 14 and 90.")
  }
}


function variant2() {
  if (age < 14 || age > 90) {
    alert("Age is not between 14 and 90.")
  } else {
    alert("Age is between 14 and 90.")
  }
}
variant2()