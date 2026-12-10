import {
    getProfileListings,
    getProfileBids,
    getProfileWins,
} from "../api/profiles.js";
import {
    renderProfileListings,
    renderProfileBids,
    renderProfileWins,
} from "../ui/renderProfileListings.js";

export function setupProfileEvents(name) {
    const content = document.getElementById('content');
    const listingsTab = document.getElementById('listingsTab');
    const bidsTab = document.getElementById('bidsTab');
    const winsTab = document.getElementById('winsTab');
    const editButton = document.getElementById('editButton');

    function setActiveTab(activeTab) {
        const tabs = [listingsTab, bidsTab, winsTab];
        tabs.forEach((tab) => {
            tab.classList.remove('border-bottom', 'border-2', 'border-accent');
        });

        activeTab.classList.add('border-bottom', 'border-2', 'border-accent');
    }

    // Event listener for listings tab
    listingsTab.addEventListener('click', async () => {
        setActiveTab(listingsTab);
        try {
            const response = await getProfileListings(name);
            renderProfileListings(response.data, content);
        } catch (error) {
            console.error('Error fetching profile listings:', error);
        }
    });

    // Event listener for bids tab
    bidsTab.addEventListener('click', async () => {
        setActiveTab(bidsTab);
        try {
            const response = await getProfileBids(name);
            renderProfileBids(response.data, content);
        } catch (error) {
            console.error('Error fetching profile bids:', error);
        }
    });

    // Event listener for wins tab
    winsTab.addEventListener('click', async () => {
        setActiveTab(winsTab);
        try {
            const response = await getProfileWins(name);
            renderProfileWins(response.data, content);
        } catch (error) {
            console.error('Error fetching profile wins:', error);
        }
    });

    // Event listener for edit profile button
    if (editButton) {
        editButton.addEventListener('click', () => {
            window.location.href = './edit-profile.html';
        });
    }

    // Logout-button in header
    document.addEventListener('click', (e) => {
        const logoutButton = e.target.closest('#logoutButton, #mobileLogoutButton');

        if (!logoutButton) return;
        localStorage.removeItem('accessToken');
        localStorage.removeItem('user');
        window.location.href = './index.html';
    });

    // Load listings by default
    listingsTab.click();
}