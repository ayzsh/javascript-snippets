function method1() {
  let userName = prompt("Enter your username: ", "");
  if (userName == "Admin") {
    let password = prompt("Enter your password: ", "");
    if (password == "TheMaster") {
      alert("Welcome!");
    } else if (password == "" || password == null) {
      alert("Canceled");
    } else {
      alert("Wrong Password");
    }
  } else if (userName == "" || userName == null) {
    alert("Canceled");
  } else {
    alert(`I do not know you, ${userName}.`);
  }
}

function method2() {
  const userName = prompt("Enter your username: ", "")?.trim() ?? "";

  if (!userName) {
    alert("Canceled!");
  } else if (userName !== "Admin") {
    alert(`I do not know you, ${userName}!`);
  } else {
    const password = prompt("Enter your password: ")?.trim() ?? "";
    alert(
      !password
        ? "Canceled"
        : password !== "TheMaster"
          ? "Wrong Password"
          : "Welcome",
    );
  }
}

method2();
