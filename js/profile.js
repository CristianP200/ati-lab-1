function obtenerIdiomaUrl() {
    const params = new URLSearchParams(window.location.search);
    const lang = (params.get("lang") || "ES").toUpperCase();
    const idiomasValidos = ["ES", "EN", "PT"];
    return idiomasValidos.includes(lang) ? lang : "ES";
}

function cargarConfiguracionPerfil(lang) {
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
        userLink.innerHTML = `
            <img src="./icon/userIcon.svg" alt="${config.profile}">
            <span class="user-label">${config.profile}</span>
        `;
    }

    const footerCopy = document.getElementById("footer-copy");
    if (footerCopy) {
        footerCopy.textContent = config.copyRight;
    }
}

function configurarMenuDesplegable() {
    const menuBtn = document.querySelector(".menu-toggle");
    const navbar = document.querySelector(".navbar");
    if (!menuBtn || !navbar) return;

    menuBtn.addEventListener("click", () => {
        navbar.classList.toggle("menu-open");
    });
}

function configurarBuscadorPerfil(lang) {
    const searchForm = document.getElementById("search-form");
    const searchInput = document.getElementById("search-input");
    if (!searchForm || !searchInput) return;

    searchForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const query = encodeURIComponent(searchInput.value.trim());
        window.location.href = `./index.html?lang=${lang}&search=${query}`;
    });
}

function obtenerEtiquetaCampo(etiquetaConfig, valores) {
    if (Array.isArray(etiquetaConfig)) {
        return valores.length > 1 ? etiquetaConfig[1] : etiquetaConfig[0];
    }
    return etiquetaConfig;
}

function renderizarPerfilEstudiante() {
    if (typeof profile === "undefined" || typeof config === "undefined") return;

    document.title = profile.name;

    const imageBox = document.getElementById("profile-image-box");
    if (imageBox) {
        const imgBig = `./${profile.ci}/${profile.ci}Big${profile.image_ext}`;
        const imgSmall = `./${profile.ci}/${profile.ci}Small${profile.image_ext}`;

        imageBox.innerHTML = `
            <picture>
                <source media="(min-width: 769px)" srcset="${imgBig}">
                <img src="${imgSmall}" alt="Foto de ${profile.name}">
            </picture>
        `;
    }

    const detailsBox = document.getElementById("profile-details");
    if (detailsBox) {
        const labelBook = obtenerEtiquetaCampo(config.book, profile.book);
        const labelMusic = obtenerEtiquetaCampo(config.music, profile.music);
        const labelGame = obtenerEtiquetaCampo(config.video_game, profile.video_game);

        const emailLink = `<a href="mailto:${profile.email}">${profile.email}</a>`;
        const contactHtml = config.email.replace("[email]", `<br>${emailLink}`);

        detailsBox.innerHTML = `
            <h1 class="profile-name">${profile.name}</h1>

            <p class="profile-bio">${profile.description}</p>

            <table class="profile-table">
                <tr>
                    <td>${config.color}:</td>
                    <td>${profile.color}</td>
                </tr>
                <tr>
                    <td>${labelBook}:</td>
                    <td>${profile.book.join(", ")}</td>
                </tr>
                <tr>
                    <td>${labelMusic}:</td>
                    <td>${profile.music.join(", ")}</td>
                </tr>
                <tr>
                    <td>${labelGame}:</td>
                    <td>${profile.video_game.join(", ")}</td>
                </tr>
                <tr>
                    <td><strong>${config.language}:</strong></td>
                    <td><strong>${profile.language.join(", ")}</strong></td>
                </tr>
            </table>

            <p class="profile-contact">${contactHtml}</p>
        `;
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const lang = obtenerIdiomaUrl();
    const params = new URLSearchParams(window.location.search);
    const ci = params.get("ci") || "31754691";

    configurarMenuDesplegable();

    const scriptConfig = document.createElement("script");
    scriptConfig.type = "text/javascript";
    scriptConfig.src = `./conf/config${lang}.json`;
    scriptConfig.onload = () => {
        cargarConfiguracionPerfil(lang);
        configurarBuscadorPerfil(lang);

        const scriptPerfil = document.createElement("script");
        scriptPerfil.type = "text/javascript";
        scriptPerfil.src = `./${ci}/profile.json`;
        scriptPerfil.onload = () => {
            renderizarPerfilEstudiante();
        };
        document.head.appendChild(scriptPerfil);
    };
    document.head.appendChild(scriptConfig);
});