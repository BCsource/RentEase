checkSession();
greetUser();


const form = document.getElementById('updateInfo');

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

form.addEventListener('submit', function (event) {
    event.preventDefault();

    const session = getSession();
    if (!session) {
        showAlert("Session expired, please log in again.");
        window.location.href = "login.html";
        return;
    }

    let users = getUsers();
    let currentUser = users.find(user => user.email === session.email);

    if (!currentUser) {
        showAlert("User not found. Log in again.");
        clearSession();
        window.location.href = "login.html";
        return;
    }

    //-----------------USERNAME VALIDATION-----------------//

    let username = document.getElementById('usernameUpdate').value.trim();
    if (username) {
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
        currentUser.username = username;
    }
    //-----------------EMAIL VALIDATION-----------------//

    let email = document.getElementById('emailUpdate').value.trim();

    let currentPasswordForEmail = document.getElementById('passwordUpdate').value;

    if (email) {

        if (!currentPasswordForEmail) {
            showAlert("You must enter your current password in the fields bellow to change e-mail.");
            return;
        }


        if (currentPasswordForEmail !== currentUser.password) {
            showAlert("Current password is incorrect. Email not changed.");
            return;
        }


        if (!regex.test(email)) {
            showAlert("Invalid email format.");
            return;
        }


        if (!confirm(`Are you sure you want to change E-mail address to ${email}? This action will delete all flat data from user.`)) {
            return;
        }

        currentUser.email = email;
        session.email = email;
        showAlert("Email updated successfully.");
    }

    //-----------------PASSWORD VALIDATION-----------------//

    let password = document.getElementById('passwordUpdate').value;
    let confirmPassword = document.getElementById('confirmPasswordUpdate').value;

    if (password) {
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
        currentUser.password = password;
    }

    //-----------------NAME VALIDATION-----------------//
    let firstName = document.getElementById('firstnameUpdate').value.trim();

    if (firstName) {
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
        currentUser.firstName = firstName;
    }

    let lastName = document.getElementById('lastnameUpdate').value.trim();

    if (lastName) {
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
        currentUser.lastName = lastName;
    }

    //-----------------BIRTHDATE VALIDATION-----------------//


    let birthDateValue = document.getElementById('birthdateUpdate').value;
    if (birthDateValue) {
        let birthDate = new Date(birthDateValue);
        const today = new Date();

        let age = today.getFullYear() - birthDate.getFullYear();

        if (age < 18 || age > 120) {
            errorDate.textContent = "You must be older than 18 and younger than 120 to register.";
            return;
        } else {
            errorDate.textContent = "";
        }
        currentUser.birthDate = birthDateValue;
    }






    saveUsers(users);
    localStorage.setItem("session", JSON.stringify(session));

    showAlert("Your profile has been updated!");
    greetUser();
    window.location.href = "index.html";

});

document.getElementById("forgot").addEventListener("click", () => {
    const email = prompt("Enter the email you want to reset");
    if (!email) return showAlert("Canceled");

    if (!confirm(`Are you sure you want to delete account ${email}?`))
        return;

    resetUser(email);
    showAlert(`User ${email} has been deleted.`);
});
