checkSession();
greetUser();
getFlats();
showFlatCard();

function showFlatCard() {
    const div = document.getElementById("mainHome");
    div.innerHTML = "";

    const allFlats = getFlats();


    const favoriteFlats = allFlats.filter(flat => flat.isFavorite);

    if (favoriteFlats.length === 0) {
        div.innerHTML = `
    <p style="color: #40251F; font-weight: bold;">No favorite flats available. <a href="./new_flat.html" >Add a flat!</a></p>`;
    }


    favoriteFlats.forEach(flat => {
        const flatDiv = document.createElement("div");
        flatDiv.classList.add("flat-card");

        const info = document.createElement("div");
        info.classList.add("flat-info");

        info.innerHTML = `
    <h3>
        <span class="label">City:</span>
        <span class="valueCity">${flat.city}</span>
    </h3>

    <p><span class="label">Street Name:</span> <span class="value">${flat.streetName}</span></p>
    <p><span class="label">Street Number:</span> <span class="value">${flat.streetNumber}</span></p>
    <p><span class="label">Area:</span> <span class="value">${flat.areaSize} m²</span></p>
    <p><span class="label">Year Built:</span> <span class="value">${flat.yearBuilt}</span></p>
    <p><span class="label">AC:</span> <span class="value">${flat.ac ? "Yes" : "No"}</span></p>
    <p><span class="label">Price:</span> <span class="value">€${flat.rentPrice}</span></p>
    <p><span class="label">Available from:</span> <span class="value">${flat.dateAvailable}</span></p>
`;

        const removeBtn = document.createElement("button");
        removeBtn.textContent = "Remove";
        removeBtn.onclick = () => {
            removeFavorite(flat.id);
        };

        flatDiv.appendChild(info);
        flatDiv.appendChild(removeBtn);
        div.appendChild(flatDiv);
    });
}

function removeFavorite(id) {
    let flats = getFlats();
    let flat = flats.find(flat => flat.id === id);

    if (flat) {
        flat.isFavorite = false;
        saveFlats(flats);
    }

    showFlatCard();
}
