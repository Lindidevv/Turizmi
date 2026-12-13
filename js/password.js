let password = document.getElementById("password");
let button = document.getElementById("showPassword");

button.onclick = function() {
  if (password.type === "password") {
    password.type = "text";
    button.textContent = "Fshih";
  } else {
    password.type = "password";
    button.textContent = "Shfaq";
  }
};
