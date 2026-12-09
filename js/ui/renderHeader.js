export function renderHeader(isLoggedIn, profile, isProfilePage) {
    const user = profile?.data || profile || null;
    const header = document.createElement("div");
    header.className = "bidly-header w-100";

    const nav = document.createElement("nav");
    nav.className = "navbar navbar-expand-md d-flex justify-content-between align-items-center p-3 mx-auto position-relative"; 

    // Logo/Brand Name on the left side
    const brand = document.createElement("a");
    brand.href = "./index.html";
    brand.className = "navbar-brand d-flex align-items-center ps-2";
    brand.textContent = "Bidly";

    // Center nav (Auction, profile/login) - desktop
    const centerNav = document.createElement("div");
    centerNav.className = "d-none d-md-flex align-items-center gap-5 position-md-static";

    const auctionLink = document.createElement("a");
    auctionLink.href = "./index.html";
    auctionLink.textContent = "Auction";
    auctionLink.className = "nav-link fs-5";

    centerNav.appendChild(auctionLink);

    if (isLoggedIn) {
        const profileLink = document.createElement("a");
        profileLink.href = "./profile.html";
        profileLink.textContent = "Profile";
        profileLink.className = "nav-link fs-5";

        centerNav.appendChild(profileLink);
    } else {
        const loginLink = document.createElement("a");
        loginLink.href = "./login.html";
        loginLink.textContent = "Login";
        loginLink.className = "nav-link fs-5";

        centerNav.appendChild(loginLink);
    }

    // Right side - credits and logout button (if logged in) - desktop
    const rightWrapper = document.createElement("div");
    rightWrapper.className = "d-flex align-items-center gap-3";

    const rightSide = document.createElement("div");
    rightSide.className = "d-none d-md-flex align-items-center gap-3 me-2";

    if (isLoggedIn) {
        if (isProfilePage) {
            const logoutButton = document.createElement("button");
            logoutButton.textContent = "Log out";
            logoutButton.id = "logoutButton";
            logoutButton.className = "btn-ink px-3 py-2 border-0";
            rightSide.appendChild(logoutButton);
        } else {
            const credits = document.createElement("div");
            credits.className = "balance d-flex align-items-center gap-2 fs-5 credits";

            const icon = document.createElement("span");
            icon.className = "fa-solid fa-coins text-accent";

            const amount = document.createElement("span");
            amount.textContent = user?.credits ?? 0;

            credits.append(icon, amount);
            rightSide.appendChild(credits);
        }
    }

    // Hamburger menu for mobile
    const menuButton = document.createElement("button");
    menuButton.id = "menuButton";
    menuButton.type = "button";
    menuButton.setAttribute("aria-label", "Menu");
    menuButton.className = "btn p-0 fs-3 text-white d-md-none";

    const icon = document.createElement("i");
    icon.className = "fa-solid fa-bars";
    menuButton.appendChild(icon);

    // Mobile menu
    const mobileMenu = document.createElement("div");
    mobileMenu.id = "mobileMenu";
    mobileMenu.className = "bidly-header hidden position-absolute flex-column gap-4 start-0 w-100 p-4 d-md-none";
    mobileMenu.style.top = "5rem";
    mobileMenu.style.height = "100vh";
    mobileMenu.style.zIndex = "40";

    if (isLoggedIn) {
        if (isProfilePage) {
            const mobileLogout = document.createElement("button");
            mobileLogout.textContent = "Log out";
            mobileLogout.id = "mobileLogoutButton";
            mobileLogout.className = "btn-ink px-3 py-2 border-0 position-absolute";
            mobileLogout.style.top = "1rem";
            mobileLogout.style.right = "1rem";
            mobileMenu.appendChild(mobileLogout);
        } else {
            const mobileCredits = document.createElement("div");
            mobileCredits.className = "balance position-absolute d-flex align-items-center gap-2 fs-5 credits";
            mobileCredits.style.top = "1rem";
            mobileCredits.style.right = "1rem";

            const mobileIcon = document.createElement("span");
            mobileIcon.className = "fa-solid fa-coins text-accent";

            const mobileAmount = document.createElement("span");
            mobileAmount.textContent = user?.credits ?? 0;

            mobileCredits.append(mobileIcon, mobileAmount);
            mobileMenu.appendChild(mobileCredits);
        }
    }

    const mobileLinks = document.createElement("div");
    mobileLinks.className = "d-flex flex-column gap-4 mt-5";

    const mobileAuction = document.createElement("a");
    mobileAuction.href = "./index.html";
    mobileAuction.textContent = "Auction";
    mobileAuction.className = "nav-link fs-5";

    mobileLinks.appendChild(mobileAuction);

    if (isLoggedIn) {
        const mobileProfile = document.createElement("a");
        mobileProfile.href = "./profile.html";
        mobileProfile.textContent = "Profile";
        mobileProfile.className = "nav-link fs-5";

        mobileLinks.appendChild(mobileProfile);
    } else {
        const mobileLogin = document.createElement("a");
        mobileLogin.href = "./login.html";
        mobileLogin.textContent = "Login";
        mobileLogin.className = "nav-link fs-5";

        mobileLinks.appendChild(mobileLogin);
    }

    mobileMenu.appendChild(mobileLinks);
    rightWrapper.append(rightSide, menuButton);
    nav.append(brand, centerNav, rightWrapper);
    header.append(nav, mobileMenu);

    return header;
}