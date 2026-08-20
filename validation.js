document.addEventListener("DOMContentLoaded", function () {
    
    // 1. LOGIN FORM VALIDATION
   
    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
        loginForm.addEventListener("submit", function (event) {
            let isValid = true;

            // Clear previous errors
            clearError("loginEmailError");
            clearError("loginPasswordError");
            clearError("loginRoleError");

            // Fetch input values
            const email = document.getElementById("loginEmail").value.trim();
            const password = document.getElementById("loginPassword").value.trim();
            const role = document.getElementById("loginRole").value;

            // Email validation
            if (email === "") {
                showError("loginEmailError", "Email address is required.");
                isValid = false;
            } else if (!isValidEmail(email)) {
                showError("loginEmailError", "Enter a valid email containing '@' and '.'.");
                isValid = false;
            }

            // Password validation
            if (password === "") {
                showError("loginPasswordError", "Password is required.");
                isValid = false;
            } else if (password.length < 6) {
                showError("loginPasswordError", "Password must be at least 6 characters.");
                isValid = false;
            }

            // Role selection check
            if (role === "") {
                showError("loginRoleError", "Please select a user role.");
                isValid = false;
            }

            // Stop form submission if invalid
            if (!isValid) {
                event.preventDefault();
            }
        });
    }

    // 2. REGISTRATION FORM VALIDATION
    
    const registerForm = document.getElementById("registerForm");
    if (registerForm) {
        registerForm.addEventListener("submit", function (event) {
            let isValid = true;

            // Clear previous errors
            clearError("regNameError");
            clearError("regEmailError");
            clearError("regPasswordError");
            clearError("regConfirmPasswordError");
            clearError("regRoleError");

            // Fetch input values
            const fullname = document.getElementById("regName").value.trim();
            const email = document.getElementById("regEmail").value.trim();
            const password = document.getElementById("regPassword").value.trim();
            const confirmPassword = document.getElementById("regConfirmPassword").value.trim();
            const role = document.getElementById("regRole").value;

            // Full Name validation
            if (fullname === "") {
                showError("regNameError", "Full Name cannot be empty.");
                isValid = false;
            }

            // Email validation
            if (email === "") {
                showError("regEmailError", "Email address is required.");
                isValid = false;
            } else if (!isValidEmail(email)) {
                showError("regEmailError", "Enter a valid email containing '@' and '.'.");
                isValid = false;
            }

            // Password validation
            if (password === "") {
                showError("regPasswordError", "Password is required.");
                isValid = false;
            } else if (password.length < 6) {
                showError("regPasswordError", "Password must be at least 6 characters.");
                isValid = false;
            }

            // Confirm Password validation
            if (confirmPassword === "") {
                showError("regConfirmPasswordError", "Please confirm your password.");
                isValid = false;
            } else if (password !== confirmPassword) {
                showError("regConfirmPasswordError", "Passwords do not match.");
                isValid = false;
            }

            // Role validation
            if (role === "") {
                showError("regRoleError", "Please select an account role.");
                isValid = false;
            }

            // Stop form submission if invalid
            if (!isValid) {
                event.preventDefault();
            }
        });
    }

    // 3. REQUEST FORM VALIDATION

    const requestForm = document.getElementById("requestForm");
    if (requestForm) {
        requestForm.addEventListener("submit", function (event) {
            let isValid = true;

            // Clear previous errors
            clearError("reqEquipmentError");
            clearError("reqPriorityError");
            clearError("reqDescriptionError");

            // Fetch input values
            const equipName = document.getElementById("reqEquipmentName").value.trim();
            const priority = document.getElementById("reqPriority").value;
            const description = document.getElementById("reqDescription").value.trim();

            // Equipment name validation
            if (equipName === "") {
                showError("reqEquipmentError", "Equipment name is required.");
                isValid = false;
            }

            // Priority level validation
            if (priority === "") {
                showError("reqPriorityError", "Please select a priority level.");
                isValid = false;
            }

            // Description validation
            if (description === "") {
                showError("reqDescriptionError", "Please provide an issue description.");
                isValid = false;
            } else if (description.length < 10) {
                showError("reqDescriptionError", "Description must be at least 10 characters long.");
                isValid = false;
            }

            // Stop form submission if invalid
            if (!isValid) {
                event.preventDefault();
            }
        });
    }

    // HELPER FUNCTIONS

    function showError(elementId, message) {
        const errorSpan = document.getElementById(elementId);
        if (errorSpan) {
            errorSpan.innerText = message;
        }
    }

    function clearError(elementId) {
        const errorSpan = document.getElementById(elementId);
        if (errorSpan) {
            errorSpan.innerText = "";
        }
    }

    function isValidEmail(email) {
        // Basic check for '@' and '.' with character placement
        return email.indexOf("@") > 0 && email.lastIndexOf(".") > email.indexOf("@") + 1;
    }
});