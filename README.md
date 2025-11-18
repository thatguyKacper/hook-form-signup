## React Hook Form: User Signup Form

### Description

This module implements a standard user registration form using a third-party UI components library (**Material UI**) for enhanced aesthetics and user experience. The form includes the following four key fields: First Name, Last Name, Email, and Password.

### Validation and Constraints

Input validation is enforced using the following rules, with specific error messages displayed immediately below the corresponding field:

- **Required Fields:** First Name, Email, and Password must be provided.

- **Email:** Must conform to a valid email address pattern.

- **Password:** Must meet a minimum length requirement of ten (10) characters.

### Submission Handling

The form handles submission state for a robust user experience:

- **Target**: Form data is sent to a dummy endpoint, `/signup`.

- **Disabled State:** The submit button is disabled when the form is either in the submission process or when no input fields have been modified.

**Feedback:** During the submission phase, the button text dynamically changes from "Signup" to "Submitting..."