/* =========================================
   LABORATORY WORK 11
   JAVASCRIPT FORMS
   ========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("lab11ContactForm");
    const submitButton = document.getElementById("submitForm");
    const clearButton = document.getElementById("clearForm");

    const output = document.getElementById("formOutput");
    const submittedData = document.getElementById("submittedData");
    const averageRating = document.getElementById("averageRating");

    if (!form) {
        console.error("Lab 11 contact form was not found.");
        return;
    }

    const fields = Array.from(
        form.querySelectorAll("[data-field]")
    );

    const touchedFields = new Set();

    const phoneField = document.getElementById("phone");

    /* =====================================
       PHONE NUMBER FORMATTING
       Lithuanian format: +370 6xx xxxxx
       ===================================== */

    function getPhoneDigits(value) {

        let digits = value.replace(/\D/g, "");

        if (digits.startsWith("00370")) {
            digits = digits.substring(5);
        } else if (digits.startsWith("370")) {
            digits = digits.substring(3);
        }

        return digits.substring(0, 8);
    }

    function formatPhone(value) {

        const digits = getPhoneDigits(value);

        if (digits.length === 0) {
            return "";
        }

        if (digits.length <= 3) {
            return "+370 " + digits;
        }

        return (
            "+370 " +
            digits.substring(0, 3) +
            " " +
            digits.substring(3)
        );
    }

    phoneField.addEventListener("input", function () {

        this.value = formatPhone(this.value);

        touchedFields.add(this);

        validateField(this);

        updateSubmitButton();
    });


    /* =====================================
       FIELD VALIDATION
       ===================================== */

    function getFieldError(field) {

        const value = field.value.trim();
        const fieldName = field.dataset.field;

        if (value === "") {
            return "This field is required.";
        }

        switch (fieldName) {

            case "firstName":
            case "lastName":

                if (!/^\p{L}+$/u.test(value)) {
                    return "Only letters are allowed.";
                }

                break;

            case "email":

                const emailPattern =
                    /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

                if (!emailPattern.test(value)) {
                    return "Please enter a valid email address.";
                }

                break;

            case "phone":

                const digits = getPhoneDigits(value);

                if (!/^6\d{7}$/.test(digits)) {
                    return "Enter 8 digits starting with 6. Example: +370 612 34567.";
                }

                break;

            case "address":

                if (value.length < 2) {
                    return "Please enter a valid address.";
                }

                break;

            case "rating1":
            case "rating2":
            case "rating3":

                const rating = Number(value);

                if (
                    !Number.isInteger(rating) ||
                    rating < 1 ||
                    rating > 10
                ) {
                    return "Rating must be a whole number from 1 to 10.";
                }

                break;
        }

        return "";
    }


    /* =====================================
       SHOW VALIDATION MESSAGES
       ===================================== */

    function validateField(field) {

        const errorMessage = getFieldError(field);

        const errorElement = document.getElementById(
            field.dataset.error
        );

        field.classList.remove("is-valid", "is-invalid");

        if (errorMessage !== "") {

            field.classList.add("is-invalid");

            if (touchedFields.has(field)) {
                errorElement.textContent = errorMessage;
            } else {
                errorElement.textContent = "";
            }

            return false;
        }

        errorElement.textContent = "";

        if (field.value.trim() !== "") {
            field.classList.add("is-valid");
        }

        return true;
    }


    /* =====================================
       CHECK ALL FIELDS
       ===================================== */

    function updateSubmitButton() {

        const allValid = fields.every(function (field) {
            return getFieldError(field) === "";
        });

        submitButton.disabled = !allValid;
    }


    /* =====================================
       REAL-TIME VALIDATION
       ===================================== */

    fields.forEach(function (field) {

        if (field === phoneField) {
            return;
        }

        field.addEventListener("input", function () {

            touchedFields.add(field);

            validateField(field);

            updateSubmitButton();

        });

        field.addEventListener("blur", function () {

            touchedFields.add(field);

            validateField(field);

            updateSubmitButton();

        });

    });


    /* =====================================
       SUBMIT FORM
       ===================================== */

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        let allValid = true;

        fields.forEach(function (field) {

            touchedFields.add(field);

            if (!validateField(field)) {
                allValid = false;
            }

        });

        updateSubmitButton();

        if (!allValid) {
            return;
        }

        /* Create JavaScript object */

        const formData = {

            firstName:
                document.getElementById("firstName").value.trim(),

            lastName:
                document.getElementById("lastName").value.trim(),

            email:
                document.getElementById("email").value.trim(),

            phoneNumber:
                phoneField.value,

            address:
                document.getElementById("address").value.trim(),

            websiteDesignRating:
                Number(document.getElementById("rating1").value),

            websiteContentRating:
                Number(document.getElementById("rating2").value),

            overallExperienceRating:
                Number(document.getElementById("rating3").value)

        };


        /* Output object to browser console */

        console.log("Contact Form Data:", formData);


        /* Calculate average rating */

        const average = (
            formData.websiteDesignRating +
            formData.websiteContentRating +
            formData.overallExperienceRating
        ) / 3;


        /* Display submitted data on website */

        submittedData.replaceChildren();

        const displayItems = [
            ["First name", formData.firstName],
            ["Last name", formData.lastName],
            ["Email", formData.email],
            ["Phone number", formData.phoneNumber],
            ["Address", formData.address],
            ["Website design rating", formData.websiteDesignRating],
            ["Website content rating", formData.websiteContentRating],
            ["Overall experience rating", formData.overallExperienceRating]
        ];

        displayItems.forEach(function (item) {

            const paragraph = document.createElement("p");

            const label = document.createElement("strong");

            label.textContent = item[0] + ":";

            paragraph.appendChild(label);

            paragraph.appendChild(
                document.createTextNode(" " + item[1])
            );

            submittedData.appendChild(paragraph);

        });


        /* Display average rating */

        averageRating.textContent =
            formData.firstName +
            " " +
            formData.lastName +
            ": " +
            average.toFixed(1) +
            " / 10";


        /* Show result section */

        output.hidden = false;

        output.scrollIntoView({
            behavior: "smooth",
            block: "nearest"
        });

    });


    /* =====================================
       CLEAR FORM
       ===================================== */

    clearButton.addEventListener("click", function () {

        /* Reset all input fields */

        form.reset();

        /* Clear touched fields */

        touchedFields.clear();

        /* Remove validation styles and messages */

        fields.forEach(function (field) {

            field.classList.remove("is-valid", "is-invalid");

            const errorElement = document.getElementById(
                field.dataset.error
            );

            errorElement.textContent = "";

        });

        /* Clear displayed result */

        submittedData.replaceChildren();

        averageRating.textContent = "";

        output.hidden = true;

        /* Disable submit button again */

        updateSubmitButton();

    });


    /* Initial form state */

    updateSubmitButton();

    console.log("Laboratory Work 11 initialized successfully.");

});