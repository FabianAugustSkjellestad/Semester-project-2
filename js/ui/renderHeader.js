export function renderHeader(isLoggedIn, profile, isProfilePage) {
    const user = profile?.data || profile || null;

    const header = document.createElement("div");
    header.className = 