export function renderListingCard(listing) {
    const card = document.createElement('div');
    card.className = "listing-card rounded bg-white shadow-sm position-relative text-break";
    card.style.maxWidth = "20rem";

    const imageUrl = listing.media?.[0]?.url;
    const image = document.createElement('img');
    image.src = imageUrl && imageUrl.trim() !== "" ? imageUrl : "./images/placeholder-image.jpg";
    image.onerror = () => {
        image.src = "./images/placeholder-image.jpg";
};

image.alt = listing.media?.[0]?.alt || "Listing Image";
card.appendChild(image);
image.className = "w-100 rounded-top object-fit-cover";
image.style.height = "220px";

const endContainer = document.createElement('div');
endContainer.className = "bg-dark text-white opacity-75 d-flex align-items-center gap-1 position-absolute p-2 small";
endContainer.style.top = "184px";

const gavelIcon = document.createElement('span');
gavelIcon.className = "fa-solid fa-gavel small";

const endDate = document.createElement('p');
const endsAt = new Date(listing.endsAt);
const hasEnded = endsAt < new Date();
endDate.textContent = hasEnded ? `Ended: ${endsAt.toLocaleDateString()}` : `Ends: ${endsAt.toLocaleDateString()}`;
endDate.className = "small mb-0";

endContainer.appendChild(gavelIcon, endDate);

card.appendChild(endContainer);

const sellerAndTagsContainer = document.createElement('div');
sellerAndTagsContainer.className = "d-flex my-2 mx-2 justify-content-between";

const sellerInfo = document.createElement('div');
sellerInfo.className = "d-flex flex-column small";

const seller = document.createElement('p');
seller.textContent = `@${listing.seller.name}`;
seller.className = "mb-0";

const createdAt = document.createElement('p');
createdAt.textContent = `Posted: ${new Date(listing.created).toLocaleString()}`;
createdAt.className = "small text-secondary mb-0";

sellerInfo.appendChild(seller, createdAt);

const title = document.createElement('h2');
title.textContent = listing.title;
title.className = "fs-5 fw-semibold mt-3 mx-2";

const description = document.createElement('p');
description.textContent = listing.description;
description.className = "mb-4 mx-2";

sellerAndTagsContainer.appendChild(sellerInfo);

let tagsContainer;
if (listing.tags?.length) {
    tagsContainer = document.createElement('div');
    tagsContainer.className = "d-flex gap-1 flex-wrap justify-content-center align-items-center";
    listing.tags.forEach(tag => {
        const tagEl = document.createElement('span');
        tagEl.textContent = tag;
        tagEl.className = "bg-background small px-2 py-0 border rounded";
        tagsContainer.appendChild(tagEl);
    });

    sellerAndTagsContainer.appendChild(tagsContainer);
}

card.appendChild(sellerAndTagsContainer);
card.appendChild(title);
card.appendChild(description);

let bidList;
if (listing.bids?.length) {
    const recentBids = listing.bids
    .slice()
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 3);

    bidList = document.createElement('ul');
    bidList.textContent = "Recent Bids:";
    bidList.className = "list-unstyled my-3 small fw-semibold border-bottom mx-2";

    recentBids.forEach(bid => {
        const bidInfo = document.createElement('li');
        bidInfo.className = "d-flex my-2 small border-top mx-2 py-1";

        const bidder = document.createElement('span');
        bidder.textContent = `@${bid.bidder.name}`;
        bidder.className = "fw-normal mx-2";

        const amount = document.createElement('span');
        amount.textContent = `Bid: ${bid.amount} credits`;
        amount.className = "ms-auto mx-2";

        bidInfo.appendChild(bidder, amount);
        bidList.appendChild(bidInfo);
    });

    card.appendChild(bidList);
}

const buttonContainer = document.createElement('div');
buttonContainer.className = "d-flex text-center mx-2 mb-4";

const viewMoreButton = document.createElement('a');
viewMoreButton.textContent = "View More";
viewMoreButton.className = "btn btn-accent w-100 py-2 text-white rounded";
viewMoreButton.href = `../single-listing.html?id=${listing.id}`;

buttonContainer.appendChild(viewMoreButton);
card.appendChild(buttonContainer);

return card;
}