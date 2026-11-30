document.addEventListener("DOMContentLoaded", function () {
    var form = document.querySelector(".register-form");
    var emailInput = document.getElementById("email");

    var msg = document.createElement("p");
    if (form) {
        form.appendChild(msg);

        form.addEventListener("submit", function (event) {
            event.preventDefault();

            var email = emailInput.value.trim();
            alert("Email-i qe keni shkruar: [" + email + "]");

            if (email === "" || email.indexOf("@") === -1 || email.indexOf(".") === -1) {
                msg.className = "error";
                msg.textContent = "Please enter a valid email address.";
            } else {
                msg.className = "success";
                msg.textContent = "If an account exists for " + email + ", a reset link has been sent.";
                emailInput.value = "";
            }
        });
    }
});