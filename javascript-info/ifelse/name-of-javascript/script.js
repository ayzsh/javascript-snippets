const userInput = prompt("What is the official name of jsvascript?", "")

const answer = "ECMAScript"

if (userInput.toLowerCase() === answer.toLowerCase()) {
  alert(`You're goddamn right!`)
} else {
  alert(`You don't know? "${answer}"!`)
}