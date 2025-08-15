// Validation functions

// Function to validate email
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Function to validate password strength
function validatePassword(password) {
    // At least 6 characters, one uppercase, one lowercase, one number
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{6,}$/;
    return passwordRegex.test(password);
}

// Function to validate name (no numbers or special characters except spaces, hyphens, and apostrophes)
function validateName(name) {
    const nameRegex = /^[a-zA-Z\s\-']+$/;
    return nameRegex.test(name) && name.trim().length > 0;
}

// Function to validate username (alphanumeric and underscores only, 3-20 characters)
function validateUsername(username) {
    const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
    return usernameRegex.test(username);
}

// Function to validate required field
function validateRequired(value) {
    return value.trim().length > 0;
}

// Function to validate registration form
function validateRegistrationForm(formData) {
    const errors = {};
    
    // Validate first name
    if (!validateRequired(formData.firstName)) {
        errors.firstName = "First name is required";
    } else if (!validateName(formData.firstName)) {
        errors.firstName = "First name can only contain letters, spaces, hyphens, and apostrophes";
    }
    
    // Validate last name
    if (!validateRequired(formData.lastName)) {
        errors.lastName = "Last name is required";
    } else if (!validateName(formData.lastName)) {
        errors.lastName = "Last name can only contain letters, spaces, hyphens, and apostrophes";
    }
    
    // Validate username
    if (!validateRequired(formData.username)) {
        errors.username = "Username is required";
    } else if (!validateUsername(formData.username)) {
        errors.username = "Username must be 3-20 characters and contain only letters, numbers, and underscores";
    }
    
    // Validate email
    if (!validateRequired(formData.email)) {
        errors.email = "Email is required";
    } else if (!validateEmail(formData.email)) {
        errors.email = "Please enter a valid email address";
    }
    
    // Validate password
    if (!validateRequired(formData.password)) {
        errors.password = "Password is required";
    } else if (!validatePassword(formData.password)) {
        errors.password = "Password must be at least 6 characters with uppercase, lowercase, and number";
    }
    
    // Validate password confirmation
    if (!validateRequired(formData.confirmPassword)) {
        errors.confirmPassword = "Please confirm your password";
    } else if (formData.password !== formData.confirmPassword) {
        errors.confirmPassword = "Passwords do not match";
    }
    
    return {
        isValid: Object.keys(errors).length === 0,
        errors
    };
}

// Function to validate login form
function validateLoginForm(formData) {
    const errors = {};
    
    // Validate identifier (username or email)
    if (!validateRequired(formData.identifier)) {
        errors.identifier = "Username or email is required";
    }
    
    // Validate password
    if (!validateRequired(formData.password)) {
        errors.password = "Password is required";
    }
    
    return {
        isValid: Object.keys(errors).length === 0,
        errors
    };
}

// Function to validate profile form
function validateProfileForm(formData) {
    const errors = {};
    
    // Validate first name
    if (!validateRequired(formData.firstName)) {
        errors.firstName = "First name is required";
    } else if (!validateName(formData.firstName)) {
        errors.firstName = "First name can only contain letters, spaces, hyphens, and apostrophes";
    }
    
    // Validate last name
    if (!validateRequired(formData.lastName)) {
        errors.lastName = "Last name is required";
    } else if (!validateName(formData.lastName)) {
        errors.lastName = "Last name can only contain letters, spaces, hyphens, and apostrophes";
    }
    
    // Validate email
    if (!validateRequired(formData.email)) {
        errors.email = "Email is required";
    } else if (!validateEmail(formData.email)) {
        errors.email = "Please enter a valid email address";
    }
    
    return {
        isValid: Object.keys(errors).length === 0,
        errors
    };
}

// Function to validate event registration form
function validateEventRegistrationForm(formData) {
    const errors = {};
    
    // Validate name
    if (!validateRequired(formData.name)) {
        errors.name = "Name is required";
    } else if (!validateName(formData.name)) {
        errors.name = "Name can only contain letters, spaces, hyphens, and apostrophes";
    }
    
    // Validate email
    if (!validateRequired(formData.email)) {
        errors.email = "Email is required";
    } else if (!validateEmail(formData.email)) {
        errors.email = "Please enter a valid email address";
    }
    
    // Validate terms agreement
    if (!formData.terms) {
        errors.terms = "You must agree to the terms and conditions";
    }
    
    return {
        isValid: Object.keys(errors).length === 0,
        errors
    };
}

// Function to display validation errors in form
function displayFormErrors(formId, errors) {
    // Clear previous errors
    $(`${formId} .form-group`).removeClass('error');
    $(`${formId} .error-message`).text('');
    
    // Display errors
    for (const field in errors) {
        const fieldElement = $(`${formId} #reg-${field}`);
        if (fieldElement.length) {
            fieldElement.closest('.form-group').addClass('error');
            fieldElement.siblings('.error-message').text(errors[field]);
        }
    }
}

// Function to clear form errors
function clearFormErrors(formId) {
    $(`${formId} .form-group`).removeClass('error');
    $(`${formId} .error-message`).text('');
}

// Export functions
window.validation = {
    validateEmail,
    validatePassword,
    validateName,
    validateUsername,
    validateRequired,
    validateRegistrationForm,
    validateLoginForm,
    validateProfileForm,
    validateEventRegistrationForm,
    displayFormErrors,
    clearFormErrors
};