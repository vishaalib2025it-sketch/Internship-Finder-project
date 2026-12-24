
// Get search input and button
const searchInput = document.querySelector(".search-box input");
const searchButton = document.querySelector(".search-box button");

// Get all internship cards
const cards = document.querySelectorAll(".card");

// Create a message for no results
const message = document.createElement("p");
message.textContent = "No internships found!";
message.style.display = "none";
message.style.marginTop = "20px";

document.querySelector(".internships").appendChild(message);

// Search function

function searchInternships() {

    const searchValue = searchInput.value.toLowerCase().trim();

    const selectedDomain = document.getElementById("domainFilter").value;

    let found = 0;

    cards.forEach(function(card) {

        const details = card.textContent.toLowerCase();

        const matchesSearch = details.includes(searchValue);

        const matchesDomain =
            selectedDomain === "all" ||
            details.includes(selectedDomain);

        if (matchesSearch && matchesDomain) {

            card.style.display = "block";
            found++;

        } else {

            card.style.display = "none";

        }

    });

    message.style.display = found === 0 ? "block" : "none";
}


// Search button click
searchButton.addEventListener("click", searchInternships);

// Search when Enter is pressed
searchInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        searchInternships();
    }

});
