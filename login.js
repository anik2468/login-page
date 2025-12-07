const authCard = document.getElementById("authCard");
const showRegister = document.getElementById("showRegister");
const showLogin = document.getElementById("showLogin");

const textTagline = document.getElementById("textTagline");
const textTitle = document.getElementById("textTitle");
const textBody = document.getElementById("textBody");

// Login -> Register
showRegister.addEventListener("click", function (e) {
  e.preventDefault();
  authCard.classList.add("show-register");

  // text side 
  textTagline.textContent = "WELCOME";
  textTitle.textContent = "BACK!";
  textBody.textContent =
    "Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti, rem?";
});

// Register -> Login
showLogin.addEventListener("click", function (e) {
  e.preventDefault();
  authCard.classList.remove("show-register");

  textTagline.textContent = "WELCOME";
  textTitle.textContent = "BACK!";
  textBody.textContent =
    "Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti, rem?";
});
