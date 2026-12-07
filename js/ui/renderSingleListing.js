export function renderSingleListing(listing) {
    const card = document.createElement('div');
    card.className = "bg-white rounded shadow-sm p-4";
    card.style.maxWidth = "42rem";

    // Create the image element
    const media = listing.media?.length ? listing.media : [];

    // Big Image
    const bigImage = document.createElement('img');
    const bigImageUrl = media[0]?.url;
    bigImage.className = "w-100 object-fit-cover";
    bigImage.style.height = "400px";
    bigImage.onerror = () => {
        bigImage.src = "./images/placeholder-image.jpg"; // Fallback image
    };
    bigImage.src = 
    bigImageUrl && bigImageUrl.trim() !== "" 
        ? bigImageUrl
        : "./images/placeholder-image.jpg"; // Fallback image

        bigImage.alt = media[0]?.alt || "Listing Image"; // Fallback alt text

        const bigImageContainer = document.createElement('div');
        bigImageContainer.className = "position-relative";

        bigImage.dataset.index = 0; // Set the index for the big image
        bigImage.dataset.role = "main-image"; // Set the role for the big image

        // Navigation buttons
        const prevButton = document.createElement('i');
        prevButton.className = "fa-solid fa-chevron-left position-absolute top-50 start-0 translate-middle-y ms-2 bg-dark opacity-75 text-white py-2 px-2";
        prevButton.style.cursor = "pointer";

        const nextButton = document.createElement('i');
        nextButton.className = "fa-solid fa-chevron-right position-absolute top-50 end-0 translate-middle-y me-2 bg-dark opacity-75 text-white py-2 px-2";
        nextButton.style.cursor = "pointer";

        prevButton.dataset.action = "prev";
        nextButton.dataset.action = "next";

        bigImageContainer.appendChild(bigImage);

        if (media.length > 1) {
            bigImageContainer.appendChild(prevButton, nextButton);
        }

        bigImageContainer.dataset.carousel = "true"; 
        bigImageContainer.dataset.media = JSON.stringify(media); // Store the media array in a data attribute

        card.appendChild(bigImageContainer);

        // Small Images
        const smallImagesContainer = document.createElement('div');
        smallImagesContainer.className = "d-flex flex-wrap gap-2 mt-2";

        media.forEach((item) => {
            const smallImage = document.createElement('img');
            smallImage.src = 
item.url && item.url.trim() !== ""
                ? item.url
                : "./images/placeholder-image.jpg";

                smallImage.onerror = () => {
                    smallImage.src = "./images/placeholder-image.jpg"; // Fallback image
                };

                smallImage.className = "object-fit-cover";
                smallImage.style.width = "80px";
                smallImage.style.height = "80px";
                smallImage.alt = item?.alt || "Listing Image"; // Fallback alt text

                smallImagesContainer.appendChild(smallImage);
        });

        card.appendChild(smallImagesContainer);

        // Title and Description
        const title = document.createElement('h1');
        title.textContent = listing.title;
        title.className = "fs-4 mt-3 mt-lg-5 fw-semibold";
        card.appendChild(title);

        const description = document.createElement('p');
        description.textContent = listing.description;
        description.className = "mt-1";
        card.appendChild(description);

        // Tags
        let tagsContainer;
        if (listing.tags?.length) {
            tagsContainer = document.createElement('div');
            tagsContainer.className = "d-flex gap-1 flex-wrap align-items-center mt-5 mb-4";
            listing.tags.forEach((tag) => {
                const tagEl = document.createElement('span');
                tagEl.textContent = tag;
                tagEl.className = "bg-background small px-2 py-0 border rounded";
                tagsContainer.appendChild(tagEl);
            });
            card.appendChild(tagsContainer);
        }

        // Seller and created date
        const sellerInfo = document.createElement('div');
        sellerInfo.className = "d-flex justify-content-between align-items-center mt-4";
        const seller = document.createElement('p');
        seller.textContent = `Listed by: @${listing.seller.name}`;
        seller.className = "small mb-0";

        const createdAt = document.createElement('p');
        createdAt.textContent = `Posted ${new Date(listing.created).toLocaleDateString()}`;
        createdAt.className = "small text-secondary mb-0";

        sellerInfo.append(seller, createdAt);
        card.appendChild(sellerInfo);

        return card;
}