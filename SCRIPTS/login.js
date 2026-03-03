const session = getSession();

const errorUser = document.getElementById("errorMsguser");
errorUser.textContent = "";


if (session) {
    checkSession();
    window.location.href = "index.html";
}


document.getElementById("registerMbr").addEventListener("click", () => {
    window.location.href = "register.html";
});



document.getElementById("loginForm").addEventListener("submit", function (event) {
    event.preventDefault();


    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;

    const user = findUserByCredentials(username, email);


    if (!user) {
        errorUser.textContent = "Username or Email is incorrect!";
        return;
    }

    if (user.password !== password) {
        showAlert("Wrong Password!");
        return;
    }


    createSession(user);

    showAlert(`Welcome, ${user.firstName}`);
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



