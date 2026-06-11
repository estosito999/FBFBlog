(() => {
  "use strict";

  const pages = [...document.querySelectorAll(".page")];
  const navLinks = [...document.querySelectorAll(".nav-link[data-page]")];
  const navParents = [...document.querySelectorAll(".nav-parent")];
  const nestedNavParents = [...document.querySelectorAll(".nav-nested-parent")];
  const sidebar = document.getElementById("sidebar");
  const sidebarBackdrop = document.getElementById("sidebarBackdrop");
  const mobileMenu = document.getElementById("mobileMenu");
  const themeToggle = document.getElementById("themeToggle");
  const currentDate = document.getElementById("currentDate");
  const siteSearch = document.getElementById("siteSearch");
  const searchResults = document.getElementById("searchResults");
  const documentModal = document.getElementById("documentModal");
  const documentTitle = document.getElementById("documentTitle");
  const documentClose = document.getElementById("documentClose");
  const toast = document.getElementById("toast");

  const parentPages = {
    federation: document.querySelector('[data-nav-page="federation"] > .nav-parent'),
    theory: document.querySelector('[data-nav-page="theory"] > .nav-parent'),
    analysis: document.querySelector('[data-nav-page="analysis"] > .nav-parent'),
    objects: document.querySelector('[data-nav-page="objects"] > .nav-parent')
  };

  function closeSidebar() {
    sidebar.classList.remove("open");
    sidebarBackdrop.classList.remove("visible");
  }

  function showPage(pageId, anchor = "", updateHash = true) {
    const target = document.getElementById(pageId);
    if (!target || !target.classList.contains("page")) return;

    pages.forEach((page) => page.classList.toggle("active", page === target));
    navLinks.forEach((link) => link.classList.toggle("active", link.dataset.page === pageId));

    Object.entries(parentPages).forEach(([key, parent]) => {
      if (parent) parent.classList.toggle("active", key === pageId);
    });

    const currentGroup = document.querySelector(`[data-nav-page="${pageId}"]`);
    if (currentGroup) {
      currentGroup.classList.add("open");
      currentGroup.querySelector(":scope > .nav-parent")?.setAttribute("aria-expanded", "true");
    }

    if (pageId === "analysis") {
      const environmentalAnchors = ["declaracion-propositos", "diagrama-contexto", "lista-acontecimientos"];
      const behaviorAnchors = ["modelo-comportamiento", "dfd-nivel-0", "dfd-nivel-1", "procesos-dfd"];
      const model = environmentalAnchors.includes(anchor)
        ? "ambiental"
        : behaviorAnchors.includes(anchor)
          ? "comportamiento"
          : "";

      if (model) {
        const nestedGroup = document.querySelector(`[data-model="${model}"]`);
        nestedGroup?.classList.add("open");
        nestedGroup?.querySelector(".nav-nested-parent")?.setAttribute("aria-expanded", "true");
      }
    }

    if (updateHash) {
      history.replaceState(null, "", `#${pageId}${anchor ? `/${anchor}` : ""}`);
    }

    document.title = `FBF | ${target.dataset.title || "Fútbol boliviano"}`;
    closeSidebar();
    closeSearch();
    window.scrollTo({ top: 0, behavior: updateHash ? "smooth" : "auto" });

    if (anchor) {
      window.setTimeout(() => {
        const section = document.getElementById(anchor);
        section?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 120);
    }
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => showPage(link.dataset.page));
  });

  document.querySelectorAll(".nav-submenu button[data-page]").forEach((link) => {
    link.addEventListener("click", () => showPage(link.dataset.page, link.dataset.anchor || ""));
  });

  document.querySelectorAll("[data-go]").forEach((button) => {
    button.addEventListener("click", () => {
      documentModal.classList.remove("open");
      documentModal.setAttribute("aria-hidden", "true");
      showPage(button.dataset.go);
    });
  });

  navParents.forEach((parent) => {
    parent.addEventListener("click", () => {
      const group = parent.closest(".nav-group");
      const willOpen = !group.classList.contains("open");
      group.classList.toggle("open", willOpen);
      parent.setAttribute("aria-expanded", String(willOpen));
    });
  });

  nestedNavParents.forEach((parent) => {
    parent.addEventListener("click", (event) => {
      event.stopPropagation();
      const group = parent.closest(".nav-nested-group");
      const willOpen = !group.classList.contains("open");
      group.classList.toggle("open", willOpen);
      parent.setAttribute("aria-expanded", String(willOpen));
    });
  });

  mobileMenu.addEventListener("click", () => {
    sidebar.classList.add("open");
    sidebarBackdrop.classList.add("visible");
  });
  sidebarBackdrop.addEventListener("click", closeSidebar);

  function setTheme(theme) {
    const dark = theme === "dark";
    document.body.classList.toggle("dark-theme", dark);
    localStorage.setItem("fbf-theme", dark ? "dark" : "light");
  }

  const savedTheme = localStorage.getItem("fbf-theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  setTheme(savedTheme || (prefersDark ? "dark" : "light"));
  themeToggle.addEventListener("click", () => {
    setTheme(document.body.classList.contains("dark-theme") ? "light" : "dark");
  });

  currentDate.textContent = new Intl.DateTimeFormat("es-BO", {
    timeZone: "America/La_Paz",
    day: "numeric",
    month: "short",
    year: "numeric"
  }).format(new Date());

  const typeLabels = {
    photo: "Fotografía",
    diagram: "Diagrama",
    document: "Documento",
    design: "Diseño",
    logo: "Logo"
  };

  const mediaLibrary = Array.isArray(window.MEDIA_LIBRARY) ? window.MEDIA_LIBRARY : [];
  const mediaGrid = document.getElementById("mediaGrid");
  const mediaEmpty = document.getElementById("mediaEmpty");
  const mediaSearch = document.getElementById("mediaSearch");
  const mediaFilters = [...document.querySelectorAll("#mediaFilters button")];
  const libraryCount = document.getElementById("libraryCount");
  let activeMediaFilter = "all";

  function mediaCard(item) {
    return `
      <article class="media-card" data-type="${item.type}">
        <button class="media-card-image" type="button" data-media-path="${item.path}" data-media-title="${item.title}" data-media-type="${typeLabels[item.type] || "Recurso"}">
          <img src="${item.path}" alt="${item.title}" loading="lazy">
          <span class="media-type">${typeLabels[item.type] || item.type}</span>
          <span class="media-open"><svg class="icon"><use href="#icon-zoom"></use></svg></span>
        </button>
        <div class="media-card-body">
          <h3>${item.title}</h3>
          <p>${item.description}</p>
          <code class="media-path">${item.path}</code>
        </div>
      </article>
    `;
  }

  function renderMedia() {
    const query = mediaSearch.value.trim().toLowerCase();
    const filtered = mediaLibrary.filter((item) => {
      const typeMatch = activeMediaFilter === "all" || item.type === activeMediaFilter;
      const textMatch = `${item.title} ${item.description} ${item.path}`.toLowerCase().includes(query);
      return typeMatch && textMatch;
    });

    mediaGrid.innerHTML = filtered.map(mediaCard).join("");
    mediaEmpty.classList.toggle("visible", filtered.length === 0);
    bindMediaOpeners(mediaGrid);
  }

  libraryCount.textContent = String(mediaLibrary.length);
  mediaFilters.forEach((button) => {
    button.addEventListener("click", () => {
      activeMediaFilter = button.dataset.filter;
      mediaFilters.forEach((item) => item.classList.toggle("active", item === button));
      renderMedia();
    });
  });
  mediaSearch.addEventListener("input", renderMedia);

  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxType = document.getElementById("lightboxType");
  const lightboxStage = document.getElementById("lightboxStage");
  const zoomLabel = document.getElementById("zoomLabel");
  const lightboxClose = document.getElementById("lightboxClose");
  const zoomIn = document.getElementById("zoomIn");
  const zoomOut = document.getElementById("zoomOut");
  const zoomReset = document.getElementById("zoomReset");
  let zoom = 1;
  let dragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let scrollStartX = 0;
  let scrollStartY = 0;

  function updateZoom() {
    lightboxImage.style.transform = `scale(${zoom})`;
    zoomLabel.textContent = `${Math.round(zoom * 100)}%`;
  }

  function openLightbox(path, title = "Recurso visual", type = "Imagen") {
    zoom = 1;
    lightboxImage.src = path;
    lightboxImage.alt = title;
    lightboxTitle.textContent = title;
    lightboxType.textContent = type;
    updateZoom();
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
    lightboxImage.src = "";
  }

  function bindMediaOpeners(scope = document) {
    scope.querySelectorAll("[data-media-path]").forEach((opener) => {
      if (opener.dataset.bound === "true") return;
      opener.dataset.bound = "true";
      opener.addEventListener("click", () => {
        const item = mediaLibrary.find((media) => media.path === opener.dataset.mediaPath);
        openLightbox(
          opener.dataset.mediaPath,
          opener.dataset.mediaTitle || item?.title || "Recurso visual",
          opener.dataset.mediaType || typeLabels[item?.type] || "Imagen"
        );
      });
    });
  }

  lightboxClose.addEventListener("click", closeLightbox);
  zoomIn.addEventListener("click", () => {
    zoom = Math.min(3, zoom + .25);
    updateZoom();
  });
  zoomOut.addEventListener("click", () => {
    zoom = Math.max(.5, zoom - .25);
    updateZoom();
  });
  zoomReset.addEventListener("click", () => {
    zoom = 1;
    lightboxStage.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    updateZoom();
  });

  lightboxStage.addEventListener("wheel", (event) => {
    event.preventDefault();
    zoom = Math.max(.5, Math.min(3, zoom + (event.deltaY < 0 ? .1 : -.1)));
    updateZoom();
  }, { passive: false });

  lightboxStage.addEventListener("mousedown", (event) => {
    dragging = true;
    dragStartX = event.clientX;
    dragStartY = event.clientY;
    scrollStartX = lightboxStage.scrollLeft;
    scrollStartY = lightboxStage.scrollTop;
  });
  window.addEventListener("mousemove", (event) => {
    if (!dragging) return;
    lightboxStage.scrollLeft = scrollStartX - (event.clientX - dragStartX);
    lightboxStage.scrollTop = scrollStartY - (event.clientY - dragStartY);
  });
  window.addEventListener("mouseup", () => {
    dragging = false;
  });

  bindMediaOpeners();
  renderMedia();

  document.querySelectorAll("[data-doc]").forEach((button) => {
    button.addEventListener("click", () => {
      documentTitle.textContent = button.dataset.doc;
      documentModal.classList.add("open");
      documentModal.setAttribute("aria-hidden", "false");
    });
  });

  function closeDocumentModal() {
    documentModal.classList.remove("open");
    documentModal.setAttribute("aria-hidden", "true");
  }

  documentClose.addEventListener("click", closeDocumentModal);
  documentModal.addEventListener("click", (event) => {
    if (event.target === documentModal) closeDocumentModal();
  });

  const pageSearchIndex = [
    { title: "Inicio", page: "home", keywords: "inicio portada actualidad" },
    { title: "La Federación", page: "federation", keywords: "historia misión visión valores organización" },
    { title: "Selecciones", page: "teams", keywords: "absoluta femenina juveniles playa la verde" },
    { title: "Competiciones", page: "tournaments", keywords: "liga copa simón bolívar sub 19 sub 16 torneos" },
    { title: "Marco Teórico", page: "theory", keywords: "introducción antecedentes problema árbol formulación propósito metodología planificación ticket boletos" },
    { title: "Análisis Estructurado", page: "analysis", keywords: "modelo ambiental comportamiento declaración propósitos contexto acontecimientos dfd nivel procesos eventos inventario ventas pagos ingreso reportes" },
    { title: "Orientado a Objetos", page: "objects", keywords: "uml modelo estático diccionario clases relaciones casos uso negocio sistema usuario comprador boleto pago" },
    { title: "Biblioteca visual", page: "library", keywords: "fotos diagramas diseños logos recursos" },
    { title: "Noticias", page: "news", keywords: "actualidad prensa novedades" },
    { title: "Multimedia", page: "media", keywords: "videos youtube entrevistas" },
    { title: "Contacto", page: "contact", keywords: "correo mensaje ubicación" }
  ];

  function closeSearch() {
    searchResults.classList.remove("open");
  }

  function renderSearch() {
    const query = siteSearch.value.trim().toLowerCase();
    if (query.length < 2) {
      closeSearch();
      return;
    }

    const pageMatches = pageSearchIndex
      .filter((item) => `${item.title} ${item.keywords}`.toLowerCase().includes(query))
      .slice(0, 5);
    const mediaMatches = mediaLibrary
      .filter((item) => `${item.title} ${item.description}`.toLowerCase().includes(query))
      .slice(0, 3);

    const results = [
      ...pageMatches.map((item) => `<button data-result-page="${item.page}"><span>${item.title}</span><small>Sección</small></button>`),
      ...mediaMatches.map((item) => `<button data-result-media="${item.path}"><span>${item.title}</span><small>${typeLabels[item.type]}</small></button>`)
    ];

    searchResults.innerHTML = results.length
      ? results.join("")
      : "<button disabled><span>Sin resultados</span><small>Prueba otro término</small></button>";
    searchResults.classList.add("open");

    searchResults.querySelectorAll("[data-result-page]").forEach((button) => {
      button.addEventListener("click", () => showPage(button.dataset.resultPage));
    });
    searchResults.querySelectorAll("[data-result-media]").forEach((button) => {
      button.addEventListener("click", () => {
        const item = mediaLibrary.find((media) => media.path === button.dataset.resultMedia);
        closeSearch();
        openLightbox(item.path, item.title, typeLabels[item.type]);
      });
    });
  }

  siteSearch.addEventListener("input", renderSearch);
  siteSearch.addEventListener("focus", renderSearch);
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".search-wrap")) closeSearch();
  });
  document.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      siteSearch.focus();
      siteSearch.select();
    }
    if (event.key === "Escape") {
      closeSearch();
      closeDocumentModal();
      if (lightbox.classList.contains("open")) closeLightbox();
      closeSidebar();
    }
  });

  const newsFilterButtons = [...document.querySelectorAll(".news-filter button")];
  const editorialCards = [...document.querySelectorAll(".editorial-card")];
  newsFilterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      newsFilterButtons.forEach((item) => item.classList.toggle("active", item === button));
      const filter = button.textContent.trim().toLowerCase();
      editorialCards.forEach((card) => {
        const category = card.querySelector("span").textContent.toLowerCase();
        card.style.display = filter === "todo" || category.includes(filter) ? "" : "none";
      });
    });
  });

  let toastTimer;
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("show"), 3500);
  }

  document.getElementById("contactForm").addEventListener("submit", (event) => {
    event.preventDefault();
    event.currentTarget.reset();
    showToast("Formulario demostrativo enviado. Conecta aquí tu servicio de correo.");
  });

  const hashParts = window.location.hash.replace("#", "").split("/");
  const initialPage = pages.some((page) => page.id === hashParts[0]) ? hashParts[0] : "home";
  const initializePage = () => showPage(initialPage, hashParts[1] || "", false);

  if (document.readyState === "complete") {
    initializePage();
  } else {
    window.addEventListener("load", initializePage, { once: true });
  }
})();
