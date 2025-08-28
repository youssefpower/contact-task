const form = document.querySelector(".contact-form");
const inputs = form.querySelectorAll(".form-input");

form.addEventListener("submit", function (e) {
    e.preventDefault();
    let isValid = true;

    inputs.forEach(input => {
        const errorSpan = input.nextElementSibling;

        if (input.value.trim() === "") {
            errorSpan.textContent = `Please Enter Your ${input.previousElementSibling.textContent}`;
            errorSpan.style.display = "block";
            isValid = false;
        }
        else if (input.id === "fullName" && input.value.trim().length < 3) {
            errorSpan.textContent = "Name must be at least 3 characters";
            errorSpan.style.display = "block";
            isValid = false;
        }
        else if (input.id === "emailAddress" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim())) {
            errorSpan.textContent = "Please enter a valid email address";
            errorSpan.style.display = "block";
            isValid = false;

        }
        else if (input.id === "Subject" && input.value.trim().length < 3) {
            errorSpan.textContent = "Subject must be at least 3 characters";
            errorSpan.style.display = "block";
            isValid = false;
        }
        else if (input.id === "Message" && input.value.trim().length < 10) {
            errorSpan.textContent = "Message must be at least 10 characters";
            errorSpan.style.display = "block";
            isValid = false;
        }


        else {
            errorSpan.textContent = "";
            errorSpan.style.display = "none";
        }
    });

    if (isValid) {
        alert("Form submitted successfully ✅");
        form.reset();
    }
});

inputs.forEach(input => {
    input.addEventListener("input", () => {
        const errorSpan = input.nextElementSibling;

        if (input.value.trim() !== "") {
            if (input.id === "fullName" && input.value.trim().length < 3) {
                errorSpan.textContent = "Name must be at least 3 characters";
                errorSpan.style.display = "block";
            }
            else if (input.id === "emailAddress" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim())) {
                errorSpan.textContent = "Please enter a valid email address";
                errorSpan.style.display = "block";
            }

            else if (input.id === "Subject" && input.value.trim().length < 3) {
    errorSpan.textContent = "Subject must be at least 3 characters";
    errorSpan.style.display = "block";
}
else if (input.id === "Message" && input.value.trim().length < 10) {
    errorSpan.textContent = "Message must be at least 10 characters";
    errorSpan.style.display = "block";
}

            else {
                errorSpan.textContent = "";
                errorSpan.style.display = "none";
            }
        } else {
            errorSpan.textContent = `Please Enter Your ${input.previousElementSibling.textContent}`;
            errorSpan.style.display = "block";
        }
    });
});
