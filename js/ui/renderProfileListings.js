export function renderProfileListings(listings, content) {
    content.innerHTML = ""; // Clear existing listings
    content.className = "d-flex flex-wrap justify-content-center mx-auto mt-4 mb-4 gap-3 gap-md-4"; // Add Bootstrap classes for layout
    content.style.maxWidth = "56rem"; // Set max width for the container

    if (!listings.length) {
        const empty = document.createElement("p");
        empty.textContent = "No listings yet.";
        empty.className = "w-100 text-center m-3";
        content.appendChild(empty);
        return;
    }

    listings.forEach((listing) => {
        const card = document.createElement("div");
        card.className = "w-100 mx-auto position-relative rounded overflow-hidden shadow-sm bg-white";
        card.style.maxWidth = "260px"; // Set max width for each card

        const img = document.createElement("img");
        img.src = listing.media?.[0]?.url || "../../images/placeholder-img.jpg";
        img.alt = listing.media?.[0]?.alt || "Listing image";
        img.className = "w-100 object-fit-cover";
        img.style.height = "220px"; // Set height for the image

        const button = document.createElement("a");
        button.textContent = "View more";
        button.href = "";
        button.className = "position-absolute top-0 end-0 mt-2 me-2 bg-accent text-white small px-2 py-2 rounded";
        button.style.zIndex = "10"; // Ensure the button is above the image
        button.href = `./single-listing.html?id=${listing.id}`; // Link to the single listing page

        const overlay = document.createElement("div");
        overlay.className = "w-100 text-white p-2";
        overlay.style.backgroundColor = "rgba(0, 0, 0, 0.7)"; // Semi-transparent overlay

        const title = document.createElement("h3");
        title.textContent = listing.title;
        title.className = "fw-medium fs-6";

        const ends = document.createElement("p");
        ends.textContent = `Ends: ${new Date(listing.endsAt).toLocaleDateString()}`;
        ends.className = "small fw-normal";

        overlay.append(title, ends);
        card.append(img, button, overlay);
        content.appendChild(card);
    });
}

export function renderProfileBids(bids, content) {
    content.innerHTML = "";
    content.className = "d-flex flex-wrap justify-content-center mx-auto mt-4 mb-4 gap-3 gap-md-4";
    content.style.maxWidth = "56rem";

    if (!bids.length) {
        const empty = document.createElement("p");
        empty.textContent = "No bids yet.";
        empty.className = "w-100 text-center m-3";
        content.appendChild(empty);
        return;
    }

    bids.forEach((bid) => {
        const listing = bid.listing;
        if (!listing) return; // Skip if listing is not available

        const card = document.createElement("div");
        card.className = "w-100 mx-auto position-relative rounded overflow-hidden shadow-sm bg-white";
        card.style.maxWidth = "260px";

        const img = document.createElement("img");
        img.src = listing.media?.[0]?.url || "../../images/placeholder-img.jpg";
        img.alt = listing.media?.[0]?.alt || "Bid listing image";
        img.className = "w-100 object-fit-cover";
        img.style.height = "220px";

        const button = document.createElement("a");
        button.textContent = "View more";
        button.href = "";
        button.className = "position-absolute top-0 end-0 mt-2 me-2 bg-accent text-white small px-2 py-2 rounded";
        button.style.zIndex = "10";
        button.href = `./single-listing.html?id=${listing.id}`;

        const overlay = document.createElement("div");
        overlay.className = "w-100 text-white p-2";
        overlay.style.backgroundColor = "rgba(0, 0, 0, 0.7)";

        const title = document.createElement("h3");
        title.textContent = listing.title;
        title.className = "fw-medium fs-6";

        const ends = document.createElement("p");
        ends.textContent = `Ends: ${new Date(listing.endsAt).toLocaleDateString()}`;
        ends.className = "small fw-normal";

        const amount = document.createElement("p");
        amount.textContent = `Your bid: $${bid.amount}`;
        amount.className = "fw-bold mt-2";

        overlay.append(title, ends, amount);
        card.append(img, button, overlay);
        content.appendChild(card);
    });
}

export function renderProfileWins(wins, content) {
    content.innerHTML = "";
    content.className = "d-flex flex-wrap justify-content-center mx-auto mt-4 mb-4 gap-3 gap-md-4";
    content.style.maxWidth = "56rem";

    if (!wins.length) {
        const empty = document.createElement("p");
        empty.textContent = "No wins yet.";
        empty.className = "w-100 text-center m-3";
        content.appendChild(empty);
        return;
    }

    wins.forEach((listing) => {
        const card = document.createElement("div");
        card.className = "w-100 mx-auto position-relative rounded overflow-hidden shadow-sm bg-white";
        card.style.maxWidth = "260px";

        const img = document.createElement("img");
        img.src = listing.media?.[0]?.url || "../../images/placeholder-img.jpg";
        img.alt = listing.media?.[0]?.alt || "Win listing image";
        img.className = "w-100 object-fit-cover";
        img.style.height = "220px";

        const button = document.createElement("a");
        button.textContent = "View more";
        button.href = "";
        button.className = "position-absolute top-0 end-0 mt-2 me-2 bg-accent text-white small px-2 py-2 rounded";
        button.style.zIndex = "10";
        button.href = `./single-listing.html?id=${listing.id}`;

        const overlay = document.createElement("div");
        overlay.className = "w-100 text-white p-2";
        overlay.style.backgroundColor = "rgba(0, 0, 0, 0.7)";

        const title = document.createElement("h3");
        title.textContent = listing.title;
        title.className = "fw-medium fs-6";

        const bidCount = document.createElement("p");
        const count = listing._count?.bids || listing.bids?.length || 0;
        bidCount.textContent = `Bids: ${count}`;
        bidCount.className = "fw-bold mt-2";

        overlay.append(title, bidCount);
        card.append(img, button, overlay);
        content.appendChild(card);
    });
}