// Twin Cities Animal Rescue
// Touchstone 4 - Interactive Features and Form Validation

document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // PART 1: INTEREST TRACKER
    // =====================================

    // Object containing available rescue opportunities

    const rescueInterests = {
        volunteer: "Volunteering",
        foster: "Fostering",
        adoption: "Adoption Information"
    };

    // Select the interest tracker elements

    const interestSelect = document.getElementById("saved-interest");
    const saveButton = document.getElementById("save-interest");
    const interestResult = document.getElementById("interest-result");

    // Display the selected interest

    function displayInterest(interest) {

        if (Object.hasOwn(rescueInterests, interest)) {

            interestResult.textContent =
                "Your saved interest: " + rescueInterests[interest];

        } else {

            interestResult.textContent =
                "No interest saved yet.";

        }
    }

    // Save the visitor's interest in localStorage

    function saveInterest() {

        const selectedInterest = interestSelect.value;

        if (!Object.hasOwn(rescueInterests, selectedInterest)) {

            interestResult.textContent =
                "Please choose an opportunity before saving.";

            return;
        }

        try {

            localStorage.setItem(
                "rescueInterest",
                selectedInterest
            );

            displayInterest(selectedInterest);

        } catch (error) {

            interestResult.textContent =
                "Unable to save your selection in this browser.";

        }
    }

    // Restore the saved interest when the page loads

    function loadInterest() {

        try {

            const savedInterest =
                localStorage.getItem("rescueInterest");

            if (Object.hasOwn(rescueInterests, savedInterest)) {

                interestSelect.value = savedInterest;

                displayInterest(savedInterest);

            }

        } catch (error) {

            interestResult.textContent =
                "Saved preferences are unavailable.";

        }
    }

    // Activate the interest tracker

    if (interestSelect && saveButton && interestResult) {

        saveButton.addEventListener("click", saveInterest);

        loadInterest();

    }


    // =====================================
    // PART 2: FORM VALIDATION
    // =====================================

    // Find the form and its status message

    const rescueForm = document.getElementById("rescue-form");
    const formStatus = document.getElementById("form-status");

    // Array containing form field information

    const formFields = [
        {
            id: "full-name",
            errorId: "name-error",
            label: "Full Name"
        },
        {
            id: "email",
            errorId: "email-error",
            label: "Email Address"
        },
        {
            id: "interest",
            errorId: "interest-error",
            label: "Interest Type"
        },
        {
            id: "availability",
            errorId: "availability-error",
            label: "Availability"
        },
        {
            id: "experience",
            errorId: "experience-error",
            label: "Experience With Pets"
        },
        {
            id: "message",
            errorId: "message-error",
            label: "Additional Message"
        }
    ];

    // Display an error beside a form field

    function showError(field, message) {

        const input = document.getElementById(field.id);
        const errorElement = document.getElementById(field.errorId);

        if (input && errorElement) {

            errorElement.textContent = message;

            input.setAttribute("aria-invalid", "true");

        }
    }

    // Clear an error after a correction

    function clearError(field) {

        const input = document.getElementById(field.id);
        const errorElement = document.getElementById(field.errorId);

        if (input && errorElement) {

            errorElement.textContent = "";

            input.removeAttribute("aria-invalid");

        }
    }

    // Validate one form field

    function validateField(field) {

        const input = document.getElementById(field.id);

        if (!input) {
            return false;
        }

        const value = input.value.trim();

        clearError(field);

        // Required field validation

        if (value === "") {

            showError(
                field,
                field.label + " is required."
            );

            return false;
        }

        // Minimum name length validation

        if (field.id === "full-name" && value.length < 2) {

            showError(
                field,
                "Please enter at least 2 characters for your name."
            );

            return false;
        }

        // Email format validation

        if (field.id === "email") {

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(value)) {

                showError(
                    field,
                    "Please enter a valid email address."
                );

                return false;
            }
        }

        return true;
    }

    // Validate all form fields

    function validateForm() {

        let formIsValid = true;

        formFields.forEach(function (field) {

            const fieldIsValid = validateField(field);

            if (!fieldIsValid) {

                formIsValid = false;

            }
        });

        return formIsValid;
    }

    // Activate form validation

    if (rescueForm && formStatus) {

        rescueForm.addEventListener("submit", function (event) {

            // Prevent the demonstration form from submitting

            event.preventDefault();

            const formIsValid = validateForm();

            if (!formIsValid) {

                formStatus.textContent =
                    "Please correct the highlighted fields before submitting.";

                const firstInvalidField =
                    rescueForm.querySelector('[aria-invalid="true"]');

                if (firstInvalidField) {

                    firstInvalidField.focus();

                }

            } else {

                formStatus.textContent =
                    "Your information passed validation. " +
                    "This demonstration form does not send inquiries.";

            }

        });

        // Check fields again when users correct them

        formFields.forEach(function (field) {

            const input = document.getElementById(field.id);

            if (input) {

                input.addEventListener("input", function () {

                    if (input.hasAttribute("aria-invalid")) {

                        validateField(field);

                    }

                });

                input.addEventListener("change", function () {

                    if (input.hasAttribute("aria-invalid")) {

                        validateField(field);

                    }

                });

            }

        });

    }

});