import { renderHeader } from "./ui/renderHeader.js";
import { getUser } from "./js/utils/storage.js";
import { getProfile } from "./api/profiles.js";

export async function setupHeader() {
    const headerContainer = document.getElementById("header");

    // Check if the user is logged in by checking for an access token in local storage
    const storedUser = getUser();
    const isLoggedIn = !!storedUser;
    const isProfilePage = window.location.pathname.includes("profile");

    let profile = null;

    // If the user is logged in, fetch their profile data
    if (isLoggedIn) {
        try {
            const response = await getProfile(storedUser.name);
            profile = response.data;
        } catch (error) {
            console.error("Error fetching header profile:", error);
            profile = storedUser; // Fallback to stored user data if API call fails
        }
    }

    headerContainer.innerHTML = "";
    headerContainer.appendChild(renderHeader(isLoggedIn, profile, isProfilePage));

    const menuButton = document.getElementById("menuButton");
    const mobileMenu = document.getElementById("mobileMenu");

    if (menuButton && mobileMenu) {
        menuButton.addEventListener("click", () => {
            mobileMenu.classList.toggle("hidden");
        });
    }
}