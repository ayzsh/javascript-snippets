const userInput = prompt("What is the official name of javascript?", "")

const answer = "ECMAScript"

if (userInput.toLowerCase() === answer.toLowerCase()) {
  alert(`You're goddamn right!`)
} else {
  alert(`You don't know? "${answer}"!`)
}