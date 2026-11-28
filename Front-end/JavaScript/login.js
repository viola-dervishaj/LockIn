document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("login-form");
    const userInput = document.getElementById("user");
    const passInput = document.getElementById("pass");
    const showBtn = document.getElementById("show-pass");
    const rememberInput = document.getElementById("remember");
    const userErr = document.getElementById("user-err");
    const passErr = document.getElementById("pass-err");
    const msg = document.getElementById("msg");

    const savedUser = localStorage.getItem("locin_user");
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

            if (userValue === "") {
                userErr.textContent = "Please enter your username or email.";
                valid = false;
            }

            if (passValue === "") {
                passErr.textContent = "Please enter your password.";
                valid = false;
            } else if (passValue.length < 8) {
                passErr.textContent = "Password must be at least 8 characters.";
                valid = false;
            }

            if (valid) {
                if (rememberInput && rememberInput.checked) {
                    localStorage.setItem("lockin_user", userValue)
                } else {
                    localStorage.removeItem("lockin_user");
                }

                msg.textContent = "Login form is valid. Ready to connect to backend"
            }
        });
    }
});