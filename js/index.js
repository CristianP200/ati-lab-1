function obtenerIdiomaUrl() {
    const params = new URLSearchParams(window.location.search);
    const lang = (params.get("lang") || "ES").toUpperCase();
    const idiomasValidos = ["ES", "EN", "PT"];
    return idiomasValidos.includes(lang) ? lang : "ES";
}

function normalizarTexto(texto) {
    return texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}

function escaparHtml(texto) {
    const div = document.createElement("div");
    div.textContent = texto;
    return div.innerHTML;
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
        userLink.innerHTML = `
            <img src="./icon/userIcon.svg" alt="${config.profile}">
            <span class="user-label">${config.profile}</span>
        `;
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

function configurarMenuDesplegable() {
    const menuBtn = document.querySelector(".menu-toggle");
    const navbar = document.querySelector(".navbar");
    if (!menuBtn || !navbar) return;

    menuBtn.addEventListener("click", () => {
        navbar.classList.toggle("menu-open");
    });
}

function renderizarPerfiles(listaPerfiles, lang, queryOriginal = "") {
    const grid = document.getElementById("students-grid");
    if (!grid) return;

    grid.innerHTML = "";

    if (listaPerfiles.length === 0) {
        const mensajeVacio = document.createElement("p");
        mensajeVacio.className = "no-results-message";
        const textoPlantilla = (typeof config !== "undefined" && config.noResults)
            ? config.noResults
            : "No hay perfiles que tengan en su nombre: [query]";
        const queryNegrita = `<strong>${escaparHtml(queryOriginal)}</strong>`;
        mensajeVacio.innerHTML = textoPlantilla.replace("[query]", queryNegrita);
        grid.appendChild(mensajeVacio);
        return;
    }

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

function filtrarPerfiles(termino, lang) {
    if (typeof profiles === "undefined") return;
    const consultaLimpia = normalizarTexto(termino.trim());

    if (!consultaLimpia) {
        renderizarPerfiles(profiles, lang);
        return;
    }

    const filtrados = profiles.filter((estudiante) =>
        normalizarTexto(estudiante.name).includes(consultaLimpia)
    );

    renderizarPerfiles(filtrados, lang, termino.trim());
}

function configurarBuscadorIndex(lang) {
    const searchForm = document.getElementById("search-form");
    const searchInput = document.getElementById("search-input");
    if (!searchForm || !searchInput) return;

    searchInput.addEventListener("input", () => {
        filtrarPerfiles(searchInput.value, lang);
    });

    searchForm.addEventListener("submit", (event) => {
        event.preventDefault();
        filtrarPerfiles(searchInput.value, lang);
    });
}

document.addEventListener("DOMContentLoaded", () => {
    const lang = obtenerIdiomaUrl();
    const params = new URLSearchParams(window.location.search);
    const searchInicial = params.get("search") || "";

    configurarMenuDesplegable();

    const scriptConfig = document.createElement("script");
    scriptConfig.type = "text/javascript";
    scriptConfig.src = `./conf/config${lang}.json`;
    scriptConfig.onload = () => {
        cargarConfiguracion(lang);
        configurarBuscadorIndex(lang);

        const searchInput = document.getElementById("search-input");
        if (searchInput && searchInicial) {
            searchInput.value = searchInicial;
        }
        filtrarPerfiles(searchInicial, lang);
    };
    document.head.appendChild(scriptConfig);
});