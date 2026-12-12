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
const avatar = document.getElementById("avatar");
const previewGoal = document.getElementById("preview-goal");

const nameRegex = /^[A-Za-zËëÇç ]{3,}$/; // vetem shkronja dhe hapesira, min 3
const usernameRegex = /^[a-zA-Z0-9_]{3,15}$/; // shkronja, numra, _ (3-15)
const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const hasLetter = /[a-zA-Z]/;
const hasNumber = /[0-9]/;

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

  previewGoal.textContent = "Level 1";
  for (let i = 0; i < goals.length; i++) {
    if (goals[i].checked) {
      previewGoal.textContent = "Daily goal: " + goals[i].value;
    }
  }

  if (subject.value === "Computer Science") {
    avatar.textContent = "💻";
  } else if (subject.value === "Medicine") {
    avatar.textContent = "🩺";
  } else if (subject.value === "Law") {
    avatar.textContent = "⚖️";
  } else if (subject.value === "Economics") {
    avatar.textContent = "📈";
  } else if (subject.value === "Architecture") {
    avatar.textContent = "📐";
  } else if (subject.value === "Languages") {
    avatar.textContent = "🌍";
  } else {
    avatar.textContent = "🎓";
  }

  if (xp === 50) {
    xpFill.style.background = "#5eead4";
    form.style.borderColor = "#5eead4";
  } else {
    xpFill.style.background = "#ff9f68";
    form.style.borderColor = "#4a2d5e";
  }
});

form.addEventListener("submit", function (event) {
  event.preventDefault();
  let allOk = true;

  if (!nameRegex.test(fullname.value.trim())) {
    document.getElementById("fullname-error").textContent =
      "Use only letters (at least 3).";
    allOk = false;
  } else {
    document.getElementById("fullname-error").textContent = "";
  }

  if (!usernameRegex.test(username.value)) {
    document.getElementById("username-error").textContent =
      "3-15 characters: letters, numbers or _ only.";
    allOk = false;
  } else {
    document.getElementById("username-error").textContent = "";
  }

  if (!emailRegex.test(email.value.trim())) {
    document.getElementById("email-error").textContent =
      "Enter a valid email address.";
    allOk = false;
  } else {
    document.getElementById("email-error").textContent = "";
  }

  if (
    password.value.length < 8 ||
    !hasLetter.test(password.value) ||
    !hasNumber.test(password.value)
  ) {
    document.getElementById("password-error").textContent =
      "At least 8 characters, with a letter and a number.";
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
