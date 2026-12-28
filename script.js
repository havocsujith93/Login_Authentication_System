
document.addEventListener("DOMContentLoaded", function () {

    const forms = document.querySelectorAll("form");

    forms.forEach(function (form) {

        form.addEventListener("submit", function (event) {

            const inputs = form.querySelectorAll("input");

            for (let input of inputs) {
                if (input.value.trim() === "") {
                    alert("Please fill in all fields.");
                    event.preventDefault();
                    return;
                }
            }

            const password = form.querySelector(
                'input[name="password"]'
            );

            if (password && password.value.length < 8) {
                alert("Password must contain at least 8 characters.");
                event.preventDefault();
            }

        });

    });

});
