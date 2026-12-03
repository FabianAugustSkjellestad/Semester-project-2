import { getAccessToken } from "./storage.js";

// This function checks if the user is authenticated and shows or hides the "Create Listing" button accordingly.
export function authGuardUI() {
    const createButton = document.getElementById("createListingButton");
    if (!createButton) return; 

    if (!getAccessToken()) {
        createButton.classList.add("hidden");
    } else {
        createButton.classList.remove("hidden");
    }
}

// This function checks if the user is authenticated and redirects to the index page if not.
export function authGuard() {
    if (!getAccessToken()) {
        window.location.href = "./index.html";
    }
}