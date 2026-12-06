function obtenerIdiomaUrl() {
    const params = new URLSearchParams(window.location.search);
    const lang = (params.get("lang") || "ES").toUpperCase();
    const idiomasValidos = ["ES", "EN", "PT"];
    return idiomasValidos.includes(lang) ? lang : "ES";
}

function cargarConfiguracion(lang) {
    if (typeof config === "undefined") return;

    document.documentElement.lang = lang.toLowerCase();

    const logo = document.getElementById("logo");
    if (logo && Array.isArray(config.site)) {
        logo.innerHTML = `${config.site[0]}<span class="logo-sub">${config.site[1]}</span>${config.site[2]}`;
        logo.href = `./index.html?lang=${lang}`;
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
        userLink.href = `./profile.html?ci=31754691&lang=${lang}`;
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

function renderizarPerfiles(listaPerfiles, lang) {
    const grid = document.getElementById("students-grid");
    if (!grid) return;

    grid.innerHTML = "";

    listaPerfiles.forEach((estudiante) => {
        const card = document.createElement("a");
        const targetUrl = `./profile.html?ci=${estudiante.ci}&lang=${lang}`;
        card.href = targetUrl;
        card.className = "student-card";

        const imgBig = `./${estudiante.ci}/${estudiante.ci}Big${estudiante.image_ext}`;
        const imgSmall = `./${estudiante.ci}/${estudiante.ci}Small${estudiante.image_ext}`;

        card.innerHTML = `
            <div class="card-img-wrapper">
                <picture>
                    <source media="(min-width: 769px)" srcset="${imgBig}">
                    <img src="${imgSmall}" alt="${estudiante.name}">
                </picture>
            </div>
            <div class="card-footer">
                <p>${estudiante.name}</p>
            </div>
        `;

        card.addEventListener("click", (event) => {
            event.preventDefault();
            window.location.href = targetUrl;
        });

        grid.appendChild(card);
    });
}

document.addEventListener("DOMContentLoaded", () => {
    const lang = obtenerIdiomaUrl();

    const scriptConfig = document.createElement("script");
    scriptConfig.type = "text/javascript";
    scriptConfig.src = `./conf/config${lang}.json`;
    scriptConfig.onload = () => {
        cargarConfiguracion(lang);
        if (typeof profiles !== "undefined") {
            renderizarPerfiles(profiles, lang);
        }
    };
    document.head.appendChild(scriptConfig);
});