export function renderHeader(profile) {
    const user = profile?.data || profile;
    const isLoggedIn = Boolean(user);
    const isProfilePage = window.location.pathname.includes('profile.html');

    return `
    <header class="bidly-header w-100">
        <nav class="container d-flex justify-content-between align-items-center py-3">

        <!-- Brand -->
        <a href="/index.html" class="navbar-brand fw-bold text-light m-0">Bidly</a>

        <!-- Desktop Navigation -->
        <div class="d-none d-md-flex align-items-center gap-4">
            <a href="/index.html" class="nav-link-bidly text-decor-none">Browse</a>

            ${isLoggedIn ? `
                <span class="d-flex align-items-center gap-2 text-light">
                    <i class="fa-solid fa-coins text-accent"></i>
                    <span>${user?.credits ?? 0}</span>
                </span>

                ${isProfilePage ? `
                    <button id="logoutBtn" class="btn btn-ink btn-sm">Log out</button>`
                : `<a href="/profile.html" class="btn btn-ink btn-sm">Profile</a>`
            }
            ` : `
                <a href="/login.html" class="nav-link-bidly text-decoration-none">Log in</a>
                <a href="/register.html" class="btn btn-ink btn-sm">Register</a>
            `}
        </div>

        <!-- Mobile Toggle -->
        <button id="menuButton" class="btn btn-ink btn-sm d-md-none" 
        type="button" aria-label="Toggle menu">
            <i class="fa-solid fa-bars"></i>
        </button>
        </nav>

        <!-- Mobile Menu -->
        <div id="mobileMenu" class="hidden d-md-none border-top border-secondary">
            <div class="container d-flex flex-column gap-2 py-3">
                <a href="/index.html" class="nav-link-bidly text-decoration-none">Browse</a>

                ${isLoggedIn ? `
                    <span class="d-flex align-items-center gap-2 text-light">
                        <i class="fa-solid fa-coins text-accent"></i>
                        <span>${user?.credits ?? 0}</span>
                    </span>
                    ${isProfilePage ? `
                        <button id="logoutBtnMobile" class="btn btn-ink btn-sm">Log out</button>`
                        : `<a href="/profile.html" class="btn btn-ink btn-sm align-self-start">Profile</a>`
                }` : `
                    <a href="/login.html" class="nav-link-bidly text-decoration-none">Log in</a>
                    <a href="/register.html" class="btn btn-ink btn-sm align-self-start">Register</a>
                `}
            </div>
        </div>
    </header>
    `;
}