const userInput = prompt("Enter a number of your choice.", 0f);

if (userInput > 0) {
  alert(1);
} else if (userInput < 0) {
  alert(-1);
} else if (userInput == 0) {
  alert(0);
} else {
  alert("You don't know what a number is!!!!");
}
