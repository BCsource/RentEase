checkSession();
greetUser();


function populateCities() {
    const select = document.getElementById("citySelect");
    const flats = getFlats();

    const cities = [...new Set(flats.map(flat => flat.city))];

    select.innerHTML = `<option value="">--- Filter By City ---</option>`;

    cities.forEach(city => {
        const option = document.createElement("option");
        option.value = city;
        option.textContent = city;
        select.appendChild(option);
    });
}


function flatTable() {
    const tableContainer = document.getElementById("tableAllFlats");
    tableContainer.innerHTML = "";

    const flats = getFlats();
    const table = document.createElement("table");

    const headers = [
        "City",
        "Street Name",
        "Street Number",
        "Area Size",
        "Has AC",
        "Year Built",
        "Rent Price",
        "Date Available",
        "Actions"
    ];

    const headerRow = document.createElement("tr");

    headers.forEach(headerText => {
        const th = document.createElement("th");
        th.textContent = headerText;
        headerRow.appendChild(th);
    });

    table.appendChild(headerRow);


    flats.forEach(flat => {

        const row = document.createElement("tr");

        const values = [
            flat.city,
            flat.streetName,
            flat.streetNumber,
            flat.areaSize,
            flat.ac ? "Yes" : "No",
            flat.yearBuilt,
            flat.rentPrice + " €",
            flat.dateAvailable
        ];

        values.forEach(value => {
            const td = document.createElement("td");
            td.textContent = value;
            row.appendChild(td);
        });

        const actionsTd = document.createElement("td");


        const favoriteButton = document.createElement("button");
        favoriteButton.textContent = flat.isFavorite ? "❤️" : "🤍";

        favoriteButton.addEventListener("click", () => {
            toggleFavorite(flat.id);
        });


        const deleteButton = document.createElement("button");
        deleteButton.textContent = "🗑";

        deleteButton.addEventListener("click", () => {
            deleteFlat(flat.id);
        });


        actionsTd.appendChild(favoriteButton);
        actionsTd.appendChild(deleteButton);

        row.appendChild(actionsTd);

        table.appendChild(row);
    });

    tableContainer.appendChild(table);
}

function toggleFavorite(id) {
    let flats = getFlats();
    let flat = flats.find(flat => flat.id === id);

    if (!flat) return;

    flat.isFavorite = !flat.isFavorite;
    saveFlats(flats);
    filtersAndSort();

}

flatTable()

//--------------FILTERS AND SORT----------------// Aqui nem deus sabe o que foi feito

function filtersAndSort() {

    let flats = getFlats();


    const citySelect = document.getElementById("citySelect").value;

    if (citySelect) {
        flats = flats.filter(flat => flat.city === citySelect);
    }

    const minPrice = Number(document.getElementById("minPrice").value) || 0;
    const maxPrice = Number(document.getElementById("maxPrice").value) || Infinity;


    flats = flats.filter(flat => {
        return flat.rentPrice >= minPrice &&
            flat.rentPrice <= maxPrice;
    });


    const minArea = Number(document.getElementById("minArea").value) || 0;
    const maxArea = Number(document.getElementById("maxArea").value) || Infinity;

    flats = flats.filter(flat => {
        return flat.areaSize >= minArea && flat.areaSize <= maxArea;
    });


    const sortValue = document.getElementById("sortBy").value;

    // localecompare foi a única solução que encontrei para resolver este assunto

    if (sortValue === "cityAsc") {
        flats.sort((a, b) => a.city.localeCompare(b.city));
    }

    else if (sortValue === "cityDesc") {
        flats.sort((a, b) => b.city.localeCompare(a.city));
    }

    else if (sortValue === "priceAsc") {
        flats.sort((a, b) => a.rentPrice - b.rentPrice);
    }

    else if (sortValue === "priceDesc") {
        flats.sort((a, b) => b.rentPrice - a.rentPrice);
    }

    else if (sortValue === "areaAsc") {
        flats.sort((a, b) => a.areaSize - b.areaSize);
    }

    else if (sortValue === "areaDesc") {
        flats.sort((a, b) => b.areaSize - a.areaSize);
    }


    displayFilteredFlats(flats);
}

function displayFilteredFlats(flats) {

    const tableContainer = document.getElementById("tableAllFlats");
    tableContainer.innerHTML = "";

    if (flats.length === 0) {
        tableContainer.innerHTML = "No flat found.";
        return;
    }

    const table = document.createElement("table");

    const headers = [
        "City",
        "Street Name",
        "Street Number",
        "Area Size",
        "Has AC",
        "Year Built",
        "Rent Price",
        "Date Available",
        "Actions"
    ];

    const headerRow = document.createElement("tr");
    headers.forEach(headerText => {
        const th = document.createElement("th");
        th.textContent = headerText;
        headerRow.appendChild(th);
    });
    table.appendChild(headerRow);

    flats.forEach(flat => {
        const row = document.createElement("tr");
        const values = [
            flat.city,
            flat.streetName,
            flat.streetNumber,
            flat.areaSize,
            flat.ac ? "Yes" : "No",
            flat.yearBuilt,
            flat.rentPrice + " €",
            flat.dateAvailable
        ];

        values.forEach(value => {
            const td = document.createElement("td");
            td.textContent = value;
            row.appendChild(td);
        });

        const actionsTd = document.createElement("td");


        const favoriteButton = document.createElement("button");
        favoriteButton.textContent = flat.isFavorite ? "❤️" : "🤍";

        favoriteButton.addEventListener("click", () => {
            toggleFavorite(flat.id);
        });


        const deleteButton = document.createElement("button");
        deleteButton.textContent = "🗑";

        deleteButton.addEventListener("click", () => {
            deleteFlat(flat.id);
        });


        actionsTd.appendChild(favoriteButton);
        actionsTd.appendChild(deleteButton);

        row.appendChild(actionsTd);
        table.appendChild(row);
    });

    tableContainer.appendChild(table);
}

function deleteFlat(id) {

    const confirmDelete = confirm("Are you sure you want to delete this flat?");

    if (!confirmDelete) return;

    let flats = getFlats();

    flats = flats.filter(flat => flat.id !== id);

    saveFlats(flats);

    filtersAndSort();
}



document.getElementById("citySelect").addEventListener("change", filtersAndSort);
document.getElementById("minPrice").addEventListener("input", filtersAndSort);
document.getElementById("maxPrice").addEventListener("input", filtersAndSort);
document.getElementById("minArea").addEventListener("input", filtersAndSort);
document.getElementById("maxArea").addEventListener("input", filtersAndSort);

flatTable();
populateCities();


















