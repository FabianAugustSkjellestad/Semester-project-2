import { deleteListing } from "../api/listings.js";
import { showAlert } from "../utils/alert.js";

// Image carousel on single listing page
export function changeMainImage() {
    document.addEventListener("click", (e) => {
        const button = e.target.closest("[data-action]");
        if (!button) return;

        const container = button.closest("[data-carousel]");
        const image = container.querySelector("[data-role='main-image']");

        const media = JSON.parse(container.dataset.media);
        let index = Number(image.dataset.index);

        if (button.dataset.action === "next") {
            index++;
        } else if (button.dataset.action === "prev") {
            index--;
        }

        if (index >= media.length) index = 0;
        if (index < 0) index = media.length - 1;

        const imageUrl = media[index]?.url;

        image.src = 
        imageUrl && imageUrl.trim() !== "" 
        ? imageUrl 
        : "./images/placeholder-img.jpg";
        image.dataset.index = index;
    });
}

// Modal for deleting listing
export function initDeleteModal() {
    const deleteButton = document.querySelector("[data-delete]");
    const modalEl = document.getElementById("confirmModal");
    const confirmDeleteButton = document.getElementById("confirmDeleteBtn");

    if (!deleteButton || !modalEl || !confirmDeleteButton) return;

    const modal = bootstrap.Modal.getOrCreateInstance(modalEl);

    // Open modal
    deleteButton.addEventListener("click", () => {
        modal.show();
    });

    // Confirm delete
    confirmDeleteButton.addEventListener("click", async () => {
        const params = new URLSearchParams(window.location.search);
        const listingId = params.get("id");

        if (!listingId) return;

        try {
            await deleteListing(listingId);
            modal.hide();
            showAlert("Listing deleted successfully.", "success", 3000);
            setTimeout(() => {
                window.location.href = "/profile.html";
            }, 3000);
        } catch (error) {
            showAlert("Failed to delete listing.", "error", 3000);
        }
    });
}
