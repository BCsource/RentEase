
function initialData() {
    if (!localStorage.getItem("users")) {
        localStorage.setItem("users", JSON.stringify([]));
    }
}

initialData();


function showAlert(message) {
    const alertDiv = document.getElementById('customAlert');
    const messageSpan = document.getElementById('alertMessage');

    messageSpan.innerText = message;
    alertDiv.classList.remove('hidden');


    setTimeout(() => {
        closeAlert();
    }, 5000);
}

function closeAlert() {
    document.getElementById('customAlert').classList.add('hidden');
}




//--------------------User stuff--------------//

function getUsers() {
    return JSON.parse(localStorage.getItem("users")) || [];

}

function saveUsers(users) {
    localStorage.setItem("users", JSON.stringify(users));
}

function addUser(user) {
    let users = getUsers();
    users.push(user);
    saveUsers(users);
}


function findUserByEmail(email) {
    let users = getUsers();
    return users.find(user => user.email === email);
}

function findUserByUsername(username) {
    let users = getUsers();
    return users.find(user => user.username === username);
}

function findUserByCredentials(username, email) {
    let users = getUsers();
    return users.find(user => user.username === username && user.email === email);
}

function resetUser(email) {
    let users = getUsers();
    users = users.filter(user => user.email !== email);
    let flats = getAllFlats();
    flats = flats.filter(flat => flat.ownerEmail !== email);

    saveUsers(users);
    saveFlats(flats);
}

//--------------Session stuff ----------//

function getSession() {
    return JSON.parse(localStorage.getItem("session"));

}

function createSession(user) {
    const session = {
        email: user.email,
        loginAt: Date.now()
    };
    localStorage.setItem("session", JSON.stringify(session));
}

function clearSession() {
    localStorage.removeItem("session");
}

function logout() {
    clearSession();
    window.location.href = "login.html";
}

function checkSession() {
    const session = getSession();

    if (!session) {
        window.location.href = "login.html";
        return;
    }

    const now = Date.now();
    const onGoingSession = now - session.loginAt;
    const sessionSixty = 60 * 60 * 1000;

    if (onGoingSession > sessionSixty) {
        clearSession();
        showAlert("Session has expired. Log in again.");
        window.location.href = "login.html";
    }
}

//--------greetings-------------//

function greetUser() {
    const greeting = document.getElementById("greetUser");
    if (!greeting) return;

    const session = getSession();
    if (!session) {
        greeting.textContent = "";
        return;
    }

    let user = getUsers().find(user => user.email === session.email);
    if (!user) {
        greeting.textContent = "";
        return;

    }
    greeting.textContent = `Hello, ${user.firstName} ${user.lastName}`;
}

//--------------------Flats stuff--------------//

function addFlat(flat) {
    let flats = JSON.parse(localStorage.getItem("flats")) || [];
    flats.push(flat);
    localStorage.setItem("flats", JSON.stringify(flats));
}


function getFlats() {
    var flats = JSON.parse(localStorage.getItem("flats")) || [];
    var session = getSession();
    return flats.filter(flat => flat.ownerEmail == session.email) || [];
}


function saveFlats(flats) {
    localStorage.setItem("flats", JSON.stringify(flats));
}

function getAllFlats() {
    return JSON.parse(localStorage.getItem("flats")) || [];

}