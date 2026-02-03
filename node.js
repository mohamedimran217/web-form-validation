function validateForm() {

    var username = document.getElementById("username").value;
    var password = document.getElementById("password").value;
    var confirmPassword = document.getElementById("confirmPassword").value;
    var email = document.getElementById("email").value;
    var mobile = document.getElementById("mobile").value;

    // 1. Username should not be empty
    if (username == "") {
        alert("Username should not be empty");
        return false;
    }

    // 2. Password length validation
    if (password.length < 6) {
        alert("Password must be at least 6 characters long");
        return false;
    }

    // 3. Password match validation
    if (password != confirmPassword) {
        alert("Password and Confirm Password must be the same");
        return false;
    }

    // 4. Email format validation
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address");
        return false;
    }

    // 5. Mobile number validation
    var mobilePattern = /^[0-9]{10}$/;
    if (!mobilePattern.test(mobile)) {
        alert("Mobile number must contain exactly 10 digits");
        return false;
    }

    alert("Registration Successful!");
    return true;
}
