console.log("JS Loaded ✔️");

const form = document.getElementById("signupForm");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const confirmError = document.getElementById("confirmError");
const successMsg = document.getElementById("successMsg");

form.addEventListener("submit", e => {
    e.preventDefault();
    let valid = true;

    // Email Validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailPattern.test(email.value)){
        emailError.textContent = "Enter a valid email";
        valid = false;
    } else emailError.textContent = "";

    // Password Validation
    if(password.value.length < 6){
        passwordError.textContent = "Password must be at least 6 characters";
        valid = false;
    } else passwordError.textContent = "";

    // Confirm Password
    if(password.value !== confirmPassword.value){
        confirmError.textContent = "Passwords do not match";
        valid = false;
    } else confirmError.textContent = "";

    // Final
    if(valid){
        successMsg.textContent = "Signup Successful!";
        form.reset();
    }
});
