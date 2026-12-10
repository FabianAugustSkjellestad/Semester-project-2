// Bid history card
export function renderBidList(bids) {
    const card = document.createElement('div');
    card.className = 'bg-white rounded shadow-sm p-3';
    card.style.width = '20rem';

    const title = document.createElement('h2');
    title.textContent = 'Bid History';
    title.className = 'fw-semibold border-bottom mb-2 pb-1';
    card.appendChild(title);

    if (!bids || bids.length === 0) {
        const noBidsMessage = document.createElement('p');
        noBidsMessage.textContent = 'No bids yet.';
        noBidsMessage.className = '';
        card.appendChild(noBidsMessage);
        return card;
    }

    const bidList = document.createElement('ul');
    bidList.className = 'd-flex flex-column gap-2 list-unstyled';
    bids
        .slice()
        .sort((a, b) => b.amount - a.amount) // Sort bids in descending order
        .forEach((bid) => {
            const bidInfo = document.createElement('li');
            bidInfo.className = 'd-flex justify-content-between align-items-center border-bottom pb-1';

            const bidder = document.createElement('span');
            bidder.textContent = bid.bidder?.name ?? 'Unknown';
            bidder.className = 'fw-medium';

            const amount = document.createElement('span');
            amount.textContent = `${bid.amount} credits`;
            amount.className = 'fw-semibold';

            bidInfo.append(bidder, amount);
            bidList.appendChild(bidInfo);
        });

    card.appendChild(bidList);

    return card;
}

// Bid overview card showing highest bid, total number of bids, end time and buttons for bidding, editing and deleting the listing
export function renderBidOverview(listing, 
    { canBid, isOwner, highestBid, user},) {
        const bids = listing.bids;

        const card = document.createElement('div');
        card.className = 'bg-white rounded shadow-sm p-3';
        card.style.width = '20rem';

        // Title
    if (!isOwner) {
        const title = document.createElement('h2');
        title.textContent = user
            ? `Bid in this listing`
            : `Log in to bid on this listing`;
            title.className = 'fw-semibold fs-5 border-bottom mb-2 pb-1';
        card.appendChild(title);
    }

    // Highest bid
    const highestBidContainer = document.createElement('div');
    highestBidContainer.className = 'd-flex justify-content-between align-items-center my-2';

    const highestBidText = document.createElement('p');
    highestBidText.textContent = "Highest bid";

    const highestAmount = bids.length
        ? Math.max(...bids.map((bid) => bid.amount))
        : null;
        const highestBidAmount = document.createElement('span');
        highestBidAmount.textContent = highestAmount
            ? `${highestAmount} credits`
            : 'No bids yet';
        highestBidAmount.className = 'fw-semibold';

    highestBidContainer.append(highestBidText, highestBidAmount);

    // Total number of bids
    const totalBidsContainer = document.createElement('div');
    totalBidsContainer.className = 'd-flex justify-content-between align-items-center my-2';

    const totalBidsText = document.createElement('p');
    totalBidsText.textContent = "Total bids";

    const totalBidsAmount = document.createElement('span');
    totalBidsAmount.textContent = bids ? `${bids.length}` : '0';
    totalBidsAmount.className = 'fw-semibold';

    totalBidsContainer.append(totalBidsText, totalBidsAmount);

    // End date
    const endContainer = document.createElement('div');
    endContainer.className = "d-flex justify-content-between";

    const textIconContainer = document.createElement('div');

    const gavelIcon = document.createElement('span');
    gavelIcon.className = "fa-solid fa-gavel me-2";

    const endDate = document.createElement('span');
    const endsAt = new Date(listing.endsAt);
    const hasEnded = endsAt < new Date();
    const endText = document.createElement('span');
    endText.textContent = hasEnded ? "Ended:" : "Ends:";
    endDate.textContent = endsAt.toLocaleString();
    endDate.className = "fw-semibold";

    textIconContainer.append(gavelIcon, endText);
    endContainer.append(textIconContainer, endDate);

    card.appendChild(highestBidContainer);
    card.appendChild(totalBidsContainer);
    card.appendChild(endContainer);

    // Place a bid if logged in
    if (canBid && !hasEnded) {
        const bidInputContainer = document.createElement('div');
        bidInputContainer.className = 'd-flex gap-1 justify-content-between my-5';
        bidInputContainer.dataset.bidContainer = "";

        const bidInputLabel = document.createElement('label');
        bidInputLabel.textContent = "Enter your bid";
        bidInputLabel.className = "visually-hidden";

        const bidInput = document.createElement('input');
        bidInput.type = 'number';
        bidInput.placeholder = 'Enter your bid';
        bidInput.className = 'border rounded px-2 py-3 small';
        bidInput.style.cursor = 'pointer';
        bidInput.dataset.bidInput = "";

        const placeBidButton = document.createElement('button');
        placeBidButton.textContent = 'Place Bid';
        placeBidButton.className = 'bg-accent px-2 rounded fw-medium text-white';
        placeBidButton.style.cursor = 'pointer';
        placeBidButton.dataset.placeBid = "";
        placeBidButton.dataset.listingId = listing.id;
        placeBidButton.dataset.highestBid = highestBid;

        bidInputContainer.append(bidInputLabel, bidInput, placeBidButton);
        card.appendChild(bidInputContainer);
    }

    // Edit and delete buttons if owner
    if (isOwner) {
        const toolContainer = document.createElement('div');
        toolContainer.className = 'd-flex justify-content-between my-5 gap-3';

        const editButton = document.createElement('a');
        editButton.href = `/edit-listing.html?id=${listing.id}`;
        editButton.textContent = 'Edit listing';
        editButton.className = 'bg-accent px-5 rounded text-white';
        editButton.style.cursor = 'pointer';

        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Delete listing';
        deleteButton.className = 'border border-accent rounded text-accent px-4';
        deleteButton.style.cursor = 'pointer';
        deleteButton.dataset.delete = listing.id;

        toolContainer.append(editButton, deleteButton);
        card.appendChild(toolContainer);
    }

    return card;
}