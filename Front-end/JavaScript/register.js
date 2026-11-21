// 1. Merr elementet nga faqja
const form = document.getElementById("register-form");
const fullname = document.getElementById("fullname");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirm");
const subject = document.getElementById("subject");
const goals = document.getElementsByName("goal");
const terms = document.getElementById("terms");

const toggleButton = document.getElementById("toggle-password");
const success = document.getElementById("success");
const previewName = document.getElementById("preview-name");
const xpValue = document.getElementById("xp-value");
const xpFill = document.getElementById("xp-fill");

toggleButton.addEventListener("click", function () {
  if (password.type === "password") {
    password.type = "text";
    toggleButton.textContent = "Hide";
  } else {
    password.type = "password";
    toggleButton.textContent = "Show";
  }
});

form.addEventListener("input", function () {
  let xp = 0;

  if (fullname.value !== "") {
    xp = xp + 10;
  }
  if (username.value !== "") {
    xp = xp + 10;
  }
  if (email.value !== "") {
    xp = xp + 10;
  }
  if (password.value !== "") {
    xp = xp + 10;
  }
  if (subject.value !== "") {
    xp = xp + 10;
  }

  xpValue.textContent = xp;
  xpFill.style.width = xp * 2 + "%";

  if (username.value !== "") {
    previewName.textContent = "@" + username.value;
  } else {
    previewName.textContent = "New student";
  }
});

form.addEventListener("submit", function (event) {
  event.preventDefault(); // mos e dergo formularin, se e kontrollojme vete

  let allOk = true;

  if (fullname.value.length < 3) {
    document.getElementById("fullname-error").textContent =
      "Enter your full name (at least 3 letters).";
    allOk = false;
  } else {
    document.getElementById("fullname-error").textContent = "";
  }

  if (username.value.length < 3) {
    document.getElementById("username-error").textContent =
      "Username must have at least 3 characters.";
    allOk = false;
  } else {
    document.getElementById("username-error").textContent = "";
  }

  if (!email.value.includes("@") || !email.value.includes(".")) {
    document.getElementById("email-error").textContent =
      "Enter a valid email address.";
    allOk = false;
  } else {
    document.getElementById("email-error").textContent = "";
  }

  if (password.value.length < 8) {
    document.getElementById("password-error").textContent =
      "Password must have at least 8 characters.";
    allOk = false;
  } else {
    document.getElementById("password-error").textContent = "";
  }

  if (
    confirmPassword.value === "" ||
    confirmPassword.value !== password.value
  ) {
    document.getElementById("confirm-error").textContent =
      "Passwords don't match.";
    allOk = false;
  } else {
    document.getElementById("confirm-error").textContent = "";
  }

  if (subject.value === "") {
    document.getElementById("subject-error").textContent =
      "Pick what you're studying.";
    allOk = false;
  } else {
    document.getElementById("subject-error").textContent = "";
  }

  let goalChosen = false;
  for (let i = 0; i < goals.length; i++) {
    if (goals[i].checked) {
      goalChosen = true;
    }
  }
  if (goalChosen === false) {
    document.getElementById("goal-error").textContent = "Choose a daily goal.";
    allOk = false;
  } else {
    document.getElementById("goal-error").textContent = "";
  }

  if (terms.checked === false) {
    document.getElementById("terms-error").textContent =
      "You need to accept the terms.";
    allOk = false;
  } else {
    document.getElementById("terms-error").textContent = "";
  }

  if (allOk) {
    success.textContent =
      "Welcome to LockIn, " + fullname.value + "! +50 XP 🎉";
  } else {
    success.textContent = "";
  }
});
