const form = document.getElementById('registerForm');

const regex = /^\S+@\S+\.\S+$/;
const hasLetter = /[a-zA-Z]/;
const hasNumber = /[0-9]/;
const hasSymbol = /[^a-zA-Z0-9]/;
const nameRegex = /^\p{L}+$/u;

const errorUser = document.getElementById("errorMsguser");
errorUser.textContent = "";

const errorFirst = document.getElementById("errorMsgfirst");
errorFirst.textContent = "";

const errorLast = document.getElementById("errorMsglast");
errorLast.textContent = "";

const errorDate = document.getElementById("errorDate");
errorDate.textContent = "";

document.getElementById("navLogIn").addEventListener("click", () => {
    window.location.href = "login.html";
});

form.addEventListener('submit', function (event) {
    event.preventDefault();

    //-----------------USERNAME VALIDATION-----------------//

    let username = document.getElementById('username').value.trim();
    if (username.length < 2) {
        errorUser.textContent = "Username must have at least two Characters";
        return;
    } else if (!hasLetter.test(username) || !hasNumber.test(username)) {
        errorUser.textContent = "Username must contain at least one letter and one number.";
        return;

    } else if (typeof username !== 'string') {
        console.log("Username must be a string.");

    } else {
        errorUser.textContent = "";
    }

    //-----------------EMAIL VALIDATION-----------------//

    let email = document.getElementById('email').value.trim().toLowerCase();
    if (!regex.test(email)) {
        showAlert("Invalid email.");
        return;

    } else if (typeof email !== 'string') {
        console.log("email must be a string.");
    }


    //-----------------PASSWORD VALIDATION-----------------//

    let password = document.getElementById('password').value;
    let confirmPassword = document.getElementById('confirmPassword').value;

    if (password.length < 6) {
        showAlert("Password must be at least 6 characters long, must contain at least one letter, one number and one special character.");
        return;

    } else if (!hasLetter.test(password) || !hasNumber.test(password) || !hasSymbol.test(password)) {
        showAlert("Password must contain at least one letter, one number and one special character.");
        return;

    } else if (password !== confirmPassword) {
        showAlert('Passwords do not match!');
        return;

    } else if (typeof password !== 'string') {
        console.log("password must be a string.");
    }

    //-----------------NAME VALIDATION-----------------//
    let firstName = document.getElementById('firstname').value.trim();
    if (firstName.length < 2) {
        errorFirst.textContent = "Given Name must have at least two Characters";
        return;

    } else if (!nameRegex.test(firstName)) {
        errorFirst.textContent = "Must only contain letters.";
        return;

    } else if (typeof firstName !== 'string') {
        console.log("Name must be a string.");
    } else {
        errorFirst.textContent = "";
    }

    let lastName = document.getElementById('lastname').value.trim();
    if (lastName.length < 2) {
        errorLast.textContent = "Surname must have at least two Characters";
        return;

    } else if (!nameRegex.test(lastName)) {
        errorLast.textContent = "Must only contain letters.";
        return;

    } else if (typeof lastName !== 'string') {
        console.log("Lastname must be a string.");
    } else {
        errorLast.textContent = "";
    }


    //-----------------BIRTHDATE VALIDATION-----------------//

    let birthDateValue = document.getElementById('birthdate').value;
    let birthDate = new Date(birthDateValue);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();


    if (today.getMonth() < birthDate.getMonth() ||
        (today.getMonth() === birthDate.getMonth() && today.getDate() < birthDate.getDate())) {
        age--;
    }

    if (age < 18 || age > 120) {
        errorDate.textContent = "You must be older than 18 and younger than 120 to register.";
        return;
    } else {
        errorDate.textContent = "";
    }

    //-----------------CREATE AND SAVE USER --------------------//

    let user = {
        username: username,
        email: email,
        password: password,
        firstName: firstName,
        lastName: lastName,
        birthDate: birthDateValue
    };

    let existingEmail = findUserByEmail(email);
    if (existingEmail) {
        showAlert("This email is already registered!");
        return;
    }

    let existingUsername = findUserByUsername(username);
    if (existingUsername) {
        showAlert("This username is already taken!");
        return;
    }



    addUser(user);

    showAlert(`Sucessfully registered! Welcome, ${firstName}`);



    window.location.href = "index.html";

});