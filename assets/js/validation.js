/* Form Validation Logic */

const Validation = {
    patterns: {
        email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        phone: /^\+?[\d\s-]{10,}$/,
        password: /^.{6,}$/ // Min 6 chars
    },

    validateField: (field, value) => {
        if (!value) return "This field is required";

        if (field.type === 'email' && !Validation.patterns.email.test(value)) {
            return "Please enter a valid email address";
        }

        if (field.dataset.validate === 'password' && !Validation.patterns.password.test(value)) {
            return "Password must be at least 6 characters";
        }

        if (field.dataset.validate === 'match') {
            const targetId = field.dataset.matchTarget;
            const targetValue = document.getElementById(targetId)?.value;
            if (value !== targetValue) {
                return "Passwords do not match";
            }
        }

        return null; // Valid
    },

    validateForm: (formElement) => {
        const inputs = formElement.querySelectorAll('input, select, textarea');
        let isValid = true;
        const errors = {};

        inputs.forEach(input => {
            if (input.hasAttribute('required') || input.dataset.validate) {
                const error = Validation.validateField(input, input.value);

                // Clear previous error styles
                input.classList.remove('is-invalid');
                const feedback = input.nextElementSibling;
                if (feedback && feedback.classList.contains('invalid-feedback')) {
                    feedback.textContent = '';
                }

                if (error) {
                    isValid = false;
                    errors[input.name || input.id] = error;
                    input.classList.add('is-invalid');

                    if (feedback && feedback.classList.contains('invalid-feedback')) {
                        feedback.textContent = error;
                    }
                }
            }
        });

        return isValid;
    },

    // Attach live validation listeners
    attach: (formElement) => {
        const inputs = formElement.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', () => {
                const error = Validation.validateField(input, input.value);
                input.classList.toggle('is-invalid', !!error);
                const feedback = input.nextElementSibling;
                if (feedback && feedback.classList.contains('invalid-feedback')) {
                    feedback.textContent = error || '';
                }
            });
        });
    }
};
