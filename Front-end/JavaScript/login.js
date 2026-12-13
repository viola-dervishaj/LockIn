document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("login-form");
  const userInput = document.getElementById("user");
  const passInput = document.getElementById("pass");
  const showBtn = document.getElementById("show-pass");
  const rememberInput = document.getElementById("remember");
  const userErr = document.getElementById("user-err");
  const passErr = document.getElementById("pass-err");
  const msg = document.getElementById("msg");

  const submitBtn = form.querySelector('button[type="submit"]');
  let attempts = 0;

  function lockButton(seconds) {
    submitBtn.disabled = true;
    const originalText = submitBtn.textContent;

    const timer = setInterval(() => {
      submitBtn.textContent = "Try again in " + seconds + "s";
      seconds--;

      if (seconds < 0) {
        clearInterval(timer);
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
        attempts = 0;
      }
    }, 1000);
  }

  const savedUser = localStorage.getItem("lockin_user");
  if (savedUser && userInput) {
    userInput.value = savedUser;
    if (rememberInput) {
      rememberInput.checked = true;
    }
  }

  if (showBtn && passInput) {
    showBtn.addEventListener("click", () => {
      const isHidden = passInput.type === "password";
      passInput.type = isHidden ? "text" : "password";
      showBtn.textContent = isHidden ? "Hide" : "Show";
    });
  }

  if (userInput) {
    userInput.addEventListener("input", () => {
      userErr.textContent = "";
      msg.textContent = "";
    });
  }
  if (passInput) {
    passInput.addEventListener("input", () => {
      passErr.textContent = "";
      msg.textContent = "";
    });
  }

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      let valid = true;
      userErr.textContent = "";
      passErr.textContent = "";
      msg.textContent = "";
      const userValue = userInput.value.trim();
      const passValue = passInput.value;

      const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}$/;
      if (userValue === "") {
        userErr.textContent = "Please enter your email.";
        valid = false;
      } else if (!emailRegex.test(userValue)) {
        userErr.textContent = "Please enter a valid email address.";
        valid = false;
      }

      if (passValue === "") {
        passErr.textContent = "Please enter your password.";
        valid = false;
      } else if (passValue.length < 8) {
        passErr.textContent = "Password must be at least 8 characters.";
        valid = false;
      }

      if (!valid) {
        attempts++;
        if (attempts >= 5) {
          lockButton(30);
        }
        return;
      }
      if (valid) {
        if (rememberInput && rememberInput.checked) {
          localStorage.setItem("lockin_user", userValue);
        } else {
          localStorage.removeItem("lockin_user");
        }

        const today = new Date().toDateString();
        let streak = Number(localStorage.getItem("lockin_streak")) || 0;

        if (localStorage.getItem("lockin_last_login") !== today) {
          streak = streak + 1;
          localStorage.setItem("lockin_streak", streak);
          localStorage.setItem("lockin_last_login", today);
        }

        msg.textContent = "Welcome back! 🔥 " + streak + "-day streak";
      }
    });
  }
});
