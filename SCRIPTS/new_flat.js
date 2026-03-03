checkSession();
greetUser();

const regex = /^\S+@\S+\.\S+$/;
const hasLetter = /[a-zA-Z]/;
const hasNumber = /[0-9]/;
const hasSymbol = /[^a-zA-Z0-9]/;
const nameRegex = /^\p{L}+$/u;

const form = document.getElementById('NewFlatForm');

form.addEventListener('submit', function (event) {
    event.preventDefault();

    //-----------------NEW FLAT VALIDATION-----------------//
    const city = document.getElementById('city').value.trim();

    if (typeof city !== 'string') {
        console.log("City must be a string value.");
        return;
    } else if (!hasLetter.test(city)) {
        showAlert("City must contain only letters.");
        return;
    }

    const streetName = document.getElementById('streetName').value.trim();
    if (typeof streetName !== 'string') {
        console.log("Street name must be a string value.");
        return;
    } else if (!hasLetter.test(streetName) && !hasNumber.test(streetName)) {
        showAlert("Street name must contain only letters and numbers.");
        return;
    }

    const streetNumber = Number(document.getElementById('streetNumber').value);
    if (isNaN(streetNumber) || streetNumber <= 0) {
        showAlert("Street number must be a number.");
        return;
    }

    const areaSize = Number(document.getElementById('areaSize').value);
    if (isNaN(areaSize) || areaSize <= 0) {
        showAlert("Area size must be a valid number.");
        return;
    }

    let ac = document.getElementById('ac').checked;
    if (typeof ac !== 'boolean') {
        console.log("AC must be a boolean value.");
        return;
    }



    let yearBuilt = document.getElementById('yearBuilt').value;


    if (!yearBuilt) {
        showAlert("Date of construction is required!!");
        return;
    }

    let yearBuildDate = new Date(yearBuilt);
    let today = new Date();

    if (isNaN(yearBuildDate.getTime())) {
        showAlert("Invalid date.");
        return;
    }
    if (yearBuildDate >= today) {
        showAlert("Date of construction must be in the past.");
        return;
    }



    const rentPrice = Number(document.getElementById('rentPrice').value);
    if (isNaN(rentPrice) || rentPrice <= 0) {
        showAlert("Rent price must be a valid number.");
        return;
    }

    const dateAvailable = document.getElementById('dateAvailable').value.trim();
    if (isNaN(Date.parse(dateAvailable))) {
        showAlert("Date available must be a valid date.");
        return;
    }



    //-----------------CREATE NEW FLAT-----------------//
    const session = getSession();

    let newFlat = {
        id: crypto.randomUUID(),
        ownerEmail: session.email,
        city: city,
        streetName: streetName,
        streetNumber: streetNumber,
        areaSize: areaSize,
        ac: ac,
        yearBuilt: yearBuilt,
        rentPrice: rentPrice,
        dateAvailable: dateAvailable,
        isFavorite: true,
    };

    addFlat(newFlat);
    showAlert("Flat added successfully!");

    window.location.href = "all_flats.html";

});
