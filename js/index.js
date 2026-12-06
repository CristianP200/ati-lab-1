function cargarConfiguracion() {
    if (typeof config === "undefined") return;

    const logo = document.getElementById("logo");
    if (logo && Array.isArray(config.site)) {
        logo.innerHTML = `${config.site[0]}<span class="logo-sub">${config.site[1]}</span>${config.site[2]}`;
    }

    const searchInput = document.getElementById("search-input");
    if (searchInput) {
        searchInput.placeholder = `${config.name}...`;
    }

    const searchBtn = document.getElementById("search-btn");
    if (searchBtn) {
        searchBtn.textContent = config.search;
    }

    const userLink = document.getElementById("user-profile-link");
    if (userLink) {
        userLink.title = config.profile;
        userLink.href = "./profile.html?ci=31754691";
    }

    const semesterTitle = document.getElementById("semester-title");
    if (semesterTitle) {
        semesterTitle.textContent = config.semester;
    }

    const footerCopy = document.getElementById("footer-copy");
    if (footerCopy) {
        footerCopy.textContent = config.copyRight;
    }
}

document.addEventListener("DOMContentLoaded", () => {
    cargarConfiguracion();
});