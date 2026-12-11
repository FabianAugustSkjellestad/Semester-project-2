import { getSingleListing } from "../api/listings.js";

export async function renderEditListing(id) {
    try {
        const response = await getSingleListing(id);
        const listing = response;

        document.getElementById("listingTitle").value = listing.title || "";
        document.getElementById("listingDescription").value = listing.description || "";
        document.getElementById("tags").value = listing.tags?.join(", ") || "";

        const imageContainer = document.getElementById("imageInputContainer");
        imageContainer.innerHTML = ""; // Clear existing images

        const media = listing.media || [];

        if (media.length === 0) {
            media.push({ url: "" }); // Add a placeholder if no media exists
        }

        media.forEach((image) => {
            const content = document.createElement("div");
            content.className = "mt-3 d-flex flex-column gap-1";

            const label = document.createElement("label");
            label.textContent = "Image URL";
            label.className = "form-label fw-semibold";

            const input = document.createElement("input");
            input.type = "url";
            input.value = image.url || "";
            input.name = "imageUrl";
            input.placeholder = "Enter image URL";
            input.className = "form-control auth-input";

            content.append(label, input);
            imageContainer.appendChild(content);
        });
    } catch (error) {
        console.error("Error fetching listing:", error);
    }
}