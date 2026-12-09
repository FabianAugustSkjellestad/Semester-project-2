export function renderListingCard(listing) {
    const card = document.createElement("div");
    card.className = "listing-card d-flex flex-column";

    // --- Image + end-overlay ---
    const imageWrap = document.createElement("div");
    imageWrap.className = "listing-card__media";

    const imageUrl = listing.media?.[0]?.url;
    const image = document.createElement("img");
    image.src = imageUrl && imageUrl.trim() !== "" ? imageUrl : "./images/placeholder-image.jpg";
    image.onerror = () => {
        image.src = "./images/placeholder-image.jpg";
    };
    image.alt = listing.media?.[0]?.alt || "Listing Image";
    image.className = "listing-card__img";
    imageWrap.appendChild(image);

    const endsAt = new Date(listing.endsAt);
    const hasEnded = endsAt < new Date();

    const endContainer = document.createElement("div");
    endContainer.className = "listing-card__end d-flex align-items-center gap-1";
    if (hasEnded) endContainer.classList.add("listing-card__end--ended");

    const gavelIcon = document.createElement("span");
    gavelIcon.className = "fa-solid fa-gavel";

    const endDate = document.createElement("span");
    endDate.textContent = hasEnded
        ? `Ended: ${endsAt.toLocaleDateString()}`
        : `Ends: ${endsAt.toLocaleDateString()}`;

    endContainer.appendChild(gavelIcon);
    endContainer.appendChild(endDate);
    imageWrap.appendChild(endContainer);

    card.appendChild(imageWrap);

    // --- Body ---
    const body = document.createElement("div");
    body.className = "listing-card__body d-flex flex-column flex-grow-1";

    // Seller + tags row
    const metaRow = document.createElement("div");
    metaRow.className = "listing-card__meta d-flex justify-content-between align-items-start";

    const sellerInfo = document.createElement("div");
    sellerInfo.className = "listing-card__seller d-flex flex-column";

    const seller = document.createElement("span");
    seller.textContent = `@${listing.seller.name}`;
    seller.className = "listing-card__seller-name";

    const createdAt = document.createElement("span");
    createdAt.textContent = `Posted: ${new Date(listing.created).toLocaleDateString()}`;
    createdAt.className = "listing-card__posted";

    sellerInfo.appendChild(seller);
    sellerInfo.appendChild(createdAt);
    metaRow.appendChild(sellerInfo);

    if (listing.tags?.length) {
        const tagsContainer = document.createElement("div");
        tagsContainer.className = "listing-card__tags d-flex gap-1 flex-wrap justify-content-end";
        listing.tags.forEach((tag) => {
            const tagEl = document.createElement("span");
            tagEl.textContent = tag;
            tagEl.className = "listing-card__tag";
            tagsContainer.appendChild(tagEl);
        });
        metaRow.appendChild(tagsContainer);
    }

    body.appendChild(metaRow);

    // Title + description
    const title = document.createElement("h2");
    title.textContent = listing.title;
    title.className = "listing-card__title";
    body.appendChild(title);

    const description = document.createElement("p");
    description.textContent = listing.description || "Description…";
    description.className = "listing-card__desc";
    body.appendChild(description);

    // Recent bids
    if (listing.bids?.length) {
        const recentBids = listing.bids
            .slice()
            .sort((a, b) => b.amount - a.amount)
            .slice(0, 3);

        const bidsLabel = document.createElement("p");
        bidsLabel.textContent = "Recent bids:";
        bidsLabel.className = "listing-card__bids-label";
        body.appendChild(bidsLabel);

        const bidList = document.createElement("ul");
        bidList.className = "listing-card__bids list-unstyled";

        recentBids.forEach((bid) => {
            const bidInfo = document.createElement("li");
            bidInfo.className = "listing-card__bid";

            const bidder = document.createElement("span");
            bidder.textContent = `@${bid.bidder.name}`;

            const amount = document.createElement("span");
            amount.textContent = `${bid.amount} credits`;
            amount.className = "listing-card__bid-amount";

            bidInfo.appendChild(bidder);
            bidInfo.appendChild(amount);
            bidList.appendChild(bidInfo);
        });

        body.appendChild(bidList);
    }

    // View more button
    const viewMoreButton = document.createElement("a");
    viewMoreButton.textContent = "View more";
    viewMoreButton.className = "listing-card__btn mt-auto";
    viewMoreButton.href = `../single-listing.html?id=${listing.id}`;
    body.appendChild(viewMoreButton);

    card.appendChild(body);
    return card;
}
