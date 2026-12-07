export function renderProfile(profile) {
    const user = profile.data;

    const container = document.createElement("div");
    container.className = "d-flex flex-column gap-3 my-5 mx-2 mx-md-0";

    // Profile Header
    const profileHeader = document.createElement("div");

    //Banner with edit button
    const bannerWrapper = document.createElement("div");
    bannerWrapper.className = "position-relative";

    const banner = document.createElement("img");
    banner.src = user.banner?.url || "./images/placeholder-img.jpg";
    banner.alt = user.banner?.alt || "Banner";
    banner.className = "w-100 object-fit-cover";
    banner.style.height = "128px";

    const editButton = document.createElement("button");
    editButton.textContent = "Edit profile";
    editButton.className = "position-absolute top-0 end-0 m-2 px-3 py-2 bg-dark text-white rounded border border-white";
    editButton.id = "editButton";

    bannerWrapper.append(banner, editButton);

    // Profile Content
    const profileContent = document.createElement("div");
    profileContent.className = "p-4";

    const avatar = document.createElement("img");
    avatar.src = user.avatar?.url || "./images/placeholder-img.jpg";
    avatar.alt = user.avatar?.alt || "Avatar";
    avatar.className = "rounded-circle object-fit-cover";
    avatar.style.width = "64px";
    avatar.style.height = "64px";

    // Credit 
    const credits = document.createElement("p");
    credits.className = "small border px-3 py-1 rounded shadow-sm mb-0";

    const creditIcon = document.createElement("span");
    creditIcon.className = "fa-solid fa-coins small pe-1";

    const creditText = document.createElement("span");
    creditText.textContent = user.credits || "0";

    credits.append(creditIcon, creditText);

    // User Info
    const name = document.createElement("h1");
    name.textContent = user.name;
    name.className = "fs-5 fw-semibold mb-0";

    const email = document.createElement("p");
    email.textContent = user.email;
    email.className = "small mb-0";

    const bio = document.createElement("p");
    bio.textContent = user.bio || "No bio.";
    bio.className = "mt-3 mb-0";

    // Name row with name and credits
    const nameRow = document.createElement("div");
    nameRow.className = "d-flex justify-content-between align-items-center w-100";

    nameRow.append(name, credits);

    // Text column
    const textColumn = document.createElement("div");
    textColumn.className = "d-flex flex-column flex-grow-1 mt-2";
    textColumn.append(nameRow, email, bio);

    // Left side with avatar and user info
    const leftSide = document.createElement("div");
    leftSide.className = "d-flex align-items-start gap-3 w-100";
    
    leftSide.append(avatar, textColumn);

    // Top row
    const topRow = document.createElement("div");
    topRow.className = "mt-2";

    topRow.append(leftSide);

    profileContent.append(topRow);

    profileHeader.append(bannerWrapper, profileContent);

    //Profile card
    const profileCard = document.createElement("div");
    profileCard.className = "bg-white shadow-sm rounded overflow-hidden";

    profileCard.append(profileHeader);

    // Tabs
    const tabsCard = document.createElement("div");
    tabsCard.className = "bg-white shadow-sm rounded overflow-hidden mb-5";

    const tabs = document.createElement("div");
    tabs.className = "d-flex justify-content-center gap-5 py-2";

    const listingsTab = document.createElement("button");
    listingsTab.textContent = "My Listings";
    listingsTab.className = "btn btn-link fs-6 fw-medium text-decoration-none";
    listingsTab.id = "listingsTab";

    const bidsTab = document.createElement("button");
    bidsTab.textContent = "My Bids";
    bidsTab.className = "btn btn-link fs-6 fw-medium text-decoration-none";
    bidsTab.id = "bidsTab";

    const winsTab = document.createElement("button");
    winsTab.textContent = "My Wins";
    winsTab.className = "btn btn-link fs-6 fw-medium text-decoration-none";
    winsTab.id = "winsTab";

    tabs.append(listingsTab, bidsTab, winsTab);

    // Content area
    const content = document.createElement("div");
    content.className = "p-4";
    content.id = "content";

    tabsCard.append(tabs, content);

    container.append(profileCard, tabsCard);

    return { container, content, listingsTab, bidsTab, winsTab, editButton };
}