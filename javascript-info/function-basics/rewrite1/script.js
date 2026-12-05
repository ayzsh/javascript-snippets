/*
function checkAge(age) {
  if (age > 18) {
    return true;
  } else {
    return confirm('Did parents allow you?');
  }
}
*/

// Add your code here
// (condition) ? do_This_If_True : do_This_if_False
// (condition) ? do_This_If_True : (condition) ? do_This_If_True : do_This_if_False ......

/*
function checkAge(age) {
  return age > 18 ? true : confirm("Did your parents allow it?");
}
*/

function checkAge(age) {
  return age > 18 || confirm("Did your parents allow it?")
}

function userLogin(age) {
  alert(checkAge(age) ? "You may enter!" : "You may not enter");
}

userLogin(18);
