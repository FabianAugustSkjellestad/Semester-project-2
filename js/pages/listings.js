import { getAllListings } from "../api/listings.js";
import { renderListingCard } from "../ui/renderListingCard.js";
import "../events/listingEvents.js";
import { authGuardUI } from "../utils/authGuard.js";
import { setupHeader } from "../index.js";

authGuardUI();
setupHeader();

const container = document.getElementById("listingCards");

export function renderListings(listings) {
    container.innerHTML = ""; // Clear existing listings

    listings.forEach((listing) => {
        const col = document.createElement("div");
        col.className = "col d-flex justify-content-center"; // Center the card in the column

        const card = renderListingCard(listing);
        col.appendChild(card);
        container.appendChild(card);
    });
}

export async function initListings() {
    const response = await getAllListings();
    renderListings(response);
}

initListings();