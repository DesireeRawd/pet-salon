
const openForm = document.getElementById("openForm");
const cancelForm = document.getElementById("cancelForm");
const registrationForm = document.getElementById("registrationForm");
const petForm = document.getElementById("petForm");

const successMessage = document.getElementById("successMessage");
const errorMessage = document.getElementById("errorMessage");
const submitButton = document.getElementById("submitButton");
const appointmentDate = document.getElementById("appointmentDate");

// Open registration form
openForm.addEventListener("click", function () {
    registrationForm.hidden = false;

    registrationForm.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});

// Close registration form
cancelForm.addEventListener("click", function () {
    registrationForm.hidden = true;
    successMessage.textContent = "";
    errorMessage.textContent = "";
});

// Prevent selecting a date in the past
function getLocalDate() {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

appointmentDate.min = getLocalDate();

// Submit and save registration
petForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    successMessage.textContent = "";
    errorMessage.textContent = "";

    submitButton.disabled = true;
    submitButton.textContent = "Submitting...";

    try {
        const response = await fetch(petForm.action, {
            method: "POST",
            body: new FormData(petForm),
            headers: {
                "Accept": "application/json"
            }
        });

        if (response.ok) {
            petForm.reset();

            successMessage.textContent =
                "Thank you! Your pet's registration has been received. We can't wait to see you! 🐾";

            appointmentDate.min = getLocalDate();

        } else {
            throw new Error("Registration could not be submitted.");
        }

    } catch (error) {
        errorMessage.textContent =
            "Something went wrong. Please try again or contact us directly.";
    }

    submitButton.disabled = false;
    submitButton.textContent = "Submit Registration 🐾";
});
