const MENU_ITEMS = [
  {
    "id": "desayuno-revuelto-york-queso",
    "img": "assets/carta/desayuno-revuelto-york-queso.jpg",
    "categoria": "desayunos",
    "nombre": "Desayuno 1: Revuelto de York y Queso",
    "descripcion": "Media viena con revuelto de jamón york y queso, acompañada de café, zumo o batido.",
    "precio": "4,00 €",
    "etiqueta": "Clásico",
    "alergenos": [
      "gluten",
      "huevo",
      "lacteos"
    ]
  },
  {
    "id": "desayuno-revuelto-trufa-queso",
    "img": "assets/carta/desayuno-revuelto-trufa-queso.jpg",
    "categoria": "desayunos",
    "nombre": "Desayuno 2: Revuelto de Trufa y Queso",
    "descripcion": "Media viena con revuelto aromático de trufa y queso fundente, con café, zumo o batido.",
    "precio": "4,00 €",
    "etiqueta": "Recomendado",
    "alergenos": [
      "gluten",
      "huevo",
      "lacteos"
    ]
  },
  {
    "id": "desayuno-brioche-york-queso",
    "img": "assets/carta/desayuno-brioche-york-queso.jpg",
    "categoria": "desayunos",
    "nombre": "Desayuno 3: Sándwich Brioche York y Queso",
    "descripcion": "Sándwich en pan brioche tierno con jamón york y queso, más café, zumo o batido.",
    "precio": "4,00 €",
    "etiqueta": "",
    "alergenos": [
      "gluten",
      "lacteos"
    ]
  },
  {
    "id": "desayuno-campo-tortilla-serrano",
    "img": "assets/carta/desayuno-campo-tortilla-serrano.jpg",
    "categoria": "desayunos",
    "nombre": "Desayuno 4: Pan de Campo, Tortilla y Serrano",
    "descripcion": "Pan de campo con tortilla francesa y jamón serrano, acompañada de café, zumo o batido.",
    "precio": "4,00 €",
    "etiqueta": "",
    "alergenos": [
      "gluten",
      "huevo"
    ]
  },
  {
    "id": "desayuno-premium-pringa",
    "img": "assets/carta/desayuno-premium-pringa.jpg",
    "categoria": "desayunos",
    "nombre": "Desayuno Premium: Mollete de Pringá",
    "descripcion": "Mollete entero con pringá casera, más café, zumo o batido.",
    "precio": "6,50 €",
    "etiqueta": "Premium",
    "alergenos": [
      "gluten"
    ]
  },
  {
    "id": "desayuno-premium-carne-mecha",
    "img": "assets/carta/desayuno-premium-carne-mecha.jpg",
    "categoria": "desayunos",
    "nombre": "Desayuno Premium: Mollete de Carne Mechá",
    "descripcion": "Mollete entero con carne mechá en su jugo, más café, zumo o batido.",
    "precio": "6,50 €",
    "etiqueta": "Premium",
    "alergenos": [
      "gluten"
    ]
  },
  {
    "id": "ensaladilla-langostinos",
    "img": "assets/carta/ensaladilla-langostinos.jpg",
    "categoria": "picar",
    "nombre": "Ensaladilla de Langostinos",
    "descripcion": "Ensaladilla casera suave coronada con langostinos cocidos.",
    "precio": "4,00 €",
    "etiqueta": "Top Ventas",
    "alergenos": [
      "crustaceos",
      "huevo"
    ]
  },
  {
    "id": "ensaladilla-pulpo",
    "img": "assets/carta/ensaladilla-pulpo.jpg",
    "categoria": "picar",
    "nombre": "Ensaladilla de Pulpo",
    "descripcion": "Receta tradicional con trozos tiernos de pulpo y aliño suave.",
    "precio": "5,00 €",
    "etiqueta": "",
    "alergenos": [
      "moluscos",
      "huevo"
    ]
  },
  {
    "id": "pate-cabracho",
    "img": "assets/carta/pate-cabracho.jpg",
    "categoria": "picar",
    "nombre": "Paté de Cabracho",
    "descripcion": "Crema untuosa de pescado al estilo tradicional, ideal para compartir.",
    "precio": "4,00 €",
    "etiqueta": "",
    "alergenos": [
      "pescado",
      "lacteos"
    ]
  },
  {
    "id": "papas-alina",
    "img": "assets/carta/papas-alina.jpg",
    "categoria": "picar",
    "nombre": "Papas Aliñá",
    "descripcion": "Patata cocida aliñada con aceite de oliva, vinagre, cebolla y perejil.",
    "precio": "3,50 € / 5,00 €",
    "etiqueta": "Sin Gluten",
    "alergenos": [
      "sulfitos"
    ]
  },
  {
    "id": "ensalada-burrata-pesto",
    "img": "assets/carta/ensalada-burrata-pesto.jpg",
    "categoria": "picar",
    "nombre": "Ensalada de Burrata Rellena de Pesto",
    "descripcion": "Queso burrata fresco con corazón de pesto, base verde y aceite aromático.",
    "precio": "10,00 €",
    "etiqueta": "Especialidad",
    "alergenos": [
      "lacteos",
      "frutos_secos"
    ]
  },
  {
    "id": "tabla-quesos",
    "img": "assets/carta/tabla-quesos.jpg",
    "categoria": "picar",
    "nombre": "Tabla de Quesos",
    "descripcion": "Selección variada de quesos curados y semicurados para acompañar con vino.",
    "precio": "10,00 €",
    "etiqueta": "",
    "alergenos": [
      "lacteos"
    ]
  },
  {
    "id": "crujientes-puerro-queso",
    "img": "assets/carta/crujientes-puerro-queso.jpg",
    "categoria": "calientes",
    "nombre": "Crujientes de Puerro y Queso",
    "descripcion": "Rollitos crujientes rellenos de puerro pochado y queso fundente.",
    "precio": "3,00 € / 6,00 €",
    "etiqueta": "",
    "alergenos": [
      "gluten",
      "lacteos"
    ]
  },
  {
    "id": "crujientes-aceituna-queso",
    "img": "assets/carta/crujientes-aceituna-queso.jpg",
    "categoria": "calientes",
    "nombre": "Crujientes de Aceituna y Queso",
    "descripcion": "Bocados dorados con el toque salino de la aceituna y cremosidad del queso.",
    "precio": "3,00 € / 6,00 €",
    "etiqueta": "",
    "alergenos": [
      "gluten",
      "lacteos"
    ]
  },
  {
    "id": "crujientes-langostino-curry",
    "img": "assets/carta/crujientes-langostino-curry.jpg",
    "categoria": "calientes",
    "nombre": "Crujientes de Langostino Marinado al Curry",
    "descripcion": "Crujientes especiados con langostino marinado al curry suave.",
    "precio": "3,50 € / 7,00 €",
    "etiqueta": "Recomendado",
    "alergenos": [
      "gluten",
      "crustaceos"
    ]
  },
  {
    "id": "tortillita-bacalao",
    "img": "assets/carta/tortillita-bacalao.jpg",
    "categoria": "calientes",
    "nombre": "Tortillita de Bacalao",
    "descripcion": "Fritura crujiente y aireada con bacalao desmigado y hierbas frescas.",
    "precio": "3,00 € / 6,00 €",
    "etiqueta": "Bahía",
    "alergenos": [
      "gluten",
      "pescado"
    ]
  },
  {
    "id": "croquetas-jamon-iberico",
    "img": "assets/carta/croquetas-jamon-iberico.jpg",
    "categoria": "calientes",
    "nombre": "Croquetas de Jamón Ibérico",
    "descripcion": "Bechamel casera cremosa con taquitos de jamón ibérico y rebozado crujiente.",
    "precio": "5,00 € / 10,00 €",
    "etiqueta": "Top Ventas",
    "alergenos": [
      "gluten",
      "lacteos"
    ]
  },
  {
    "id": "croquetas-queso-azul-cebolla",
    "img": "assets/carta/croquetas-queso-azul-cebolla.jpg",
    "categoria": "calientes",
    "nombre": "Croquetas de Queso Azul y Cebolla Caramelizada",
    "descripcion": "Contraste equilibrado entre queso azul intenso y dulzor de cebolla caramelizada.",
    "precio": "4,50 € / 9,00 €",
    "etiqueta": "",
    "alergenos": [
      "gluten",
      "lacteos"
    ]
  },
  {
    "id": "croquetas-rabo-toro",
    "img": "assets/carta/croquetas-rabo-toro.jpg",
    "categoria": "calientes",
    "nombre": "Croquetas de Rabo de Toro",
    "descripcion": "Croquetas contundentes elaboradas con guiso tradicional de rabo de toro.",
    "precio": "5,00 € / 10,00 €",
    "etiqueta": "",
    "alergenos": [
      "gluten",
      "lacteos",
      "sulfitos"
    ]
  },
  {
    "id": "montadito-carne-mecha",
    "img": "assets/carta/montadito-carne-mecha.jpg",
    "categoria": "calientes",
    "nombre": "Montadito de Carne Mechá en su Jugo",
    "descripcion": "Pan tierno con carne mechada casera bañada en su propio jugo.",
    "precio": "1,50 €",
    "etiqueta": "Clásico",
    "alergenos": [
      "gluten"
    ]
  },
  {
    "id": "montadito-pringa",
    "img": "assets/carta/montadito-pringa.jpg",
    "categoria": "calientes",
    "nombre": "Montadito de Pringá",
    "descripcion": "Clásico montadito andaluz con pringá desmenuzada al momento.",
    "precio": "1,50 €",
    "etiqueta": "Clásico",
    "alergenos": [
      "gluten"
    ]
  },
  {
    "id": "bacalao-dorado",
    "img": "assets/carta/bacalao-dorado.jpg",
    "categoria": "calientes",
    "nombre": "Bacalao Dorado",
    "descripcion": "Plato tradicional de bacalao desmigado, patata paja, huevo y aceitunas.",
    "precio": "12,00 €",
    "etiqueta": "",
    "alergenos": [
      "pescado",
      "huevo"
    ]
  },
  {
    "id": "albondigas-pinones-almendras",
    "img": "assets/carta/albondigas-pinones-almendras.jpg",
    "categoria": "guisos",
    "nombre": "Albóndigas de Piñones en Salsa de Almendras",
    "descripcion": "Guiso casero en salsa melosa de almendras tostadas y piñones.",
    "precio": "4,50 € / 9,00 €",
    "etiqueta": "",
    "alergenos": [
      "frutos_secos",
      "gluten"
    ]
  },
  {
    "id": "menudo",
    "img": "assets/carta/menudo.jpg",
    "categoria": "guisos",
    "nombre": "Menudo",
    "descripcion": "Guiso tradicional de cuchara con cocción lenta y especias de la casa.",
    "precio": "3,00 € / 6,00 €",
    "etiqueta": "Tradición",
    "alergenos": [
      "gluten"
    ]
  },
  {
    "id": "carrillada-vino-tinto",
    "img": "assets/carta/carrillada-vino-tinto.jpg",
    "categoria": "guisos",
    "nombre": "Carrillada al Vino Tinto",
    "descripcion": "Carrillada tierna estofada lentamente en reducción de vino tinto.",
    "precio": "5,00 € / 10,00 €",
    "etiqueta": "Top Ventas",
    "alergenos": [
      "sulfitos"
    ]
  },
  {
    "id": "carne-al-toro",
    "img": "assets/carta/carne-al-toro.jpg",
    "categoria": "guisos",
    "nombre": "Carne al Toro",
    "descripcion": "Receta clásica andaluza de carne melosa con verduras y vino.",
    "precio": "4,00 € / 8,00 €",
    "etiqueta": "",
    "alergenos": [
      "sulfitos"
    ]
  },
  {
    "id": "arroz-carrillada",
    "img": "assets/carta/arroz-carrillada.jpg",
    "categoria": "guisos",
    "nombre": "Arroz de Carrillada (Mín. 2 pax)",
    "descripcion": "Arroz meloso cocinado con fondo de carrillada al vino tinto. Precio por persona.",
    "precio": "12,00 € / pers.",
    "etiqueta": "Por Encargo",
    "alergenos": [
      "sulfitos"
    ]
  },
  {
    "id": "arroz-carne-al-toro",
    "img": "assets/carta/arroz-carne-al-toro.jpg",
    "categoria": "guisos",
    "nombre": "Arroz de Carne al Toro (Mín. 2 pax)",
    "descripcion": "Arroz sabroso con el carácter de la carne al toro. Precio por persona.",
    "precio": "10,00 € / pers.",
    "etiqueta": "Por Encargo",
    "alergenos": [
      "sulfitos"
    ]
  },
  {
    "id": "solomillo-pimienta-castellana",
    "img": "assets/carta/solomillo-pimienta-castellana.jpg",
    "categoria": "carnes",
    "nombre": "Solomillo a la Pimienta o Castellana",
    "descripcion": "Tierno solomillo a elegir en salsa de pimienta o salsa castellana.",
    "precio": "5,00 € / 10,00 €",
    "etiqueta": "",
    "alergenos": [
      "lacteos",
      "sulfitos"
    ]
  },
  {
    "id": "filetitos-ibericos",
    "img": "assets/carta/filetitos-ibericos.jpg",
    "categoria": "carnes",
    "nombre": "Filetitos Ibéricos",
    "descripcion": "Filetitos de cerdo ibérico marcados a la plancha con guarnición.",
    "precio": "12,00 €",
    "etiqueta": "",
    "alergenos": []
  },
  {
    "id": "secreto-iberico",
    "img": "assets/carta/secreto-iberico.jpg",
    "categoria": "carnes",
    "nombre": "Secreto Ibérico",
    "descripcion": "Corte jugoso de cerdo ibérico a la plancha con sal en escamas.",
    "precio": "15,00 €",
    "etiqueta": "Especialidad",
    "alergenos": []
  },
  {
    "id": "cerveza-bodega-barril",
    "img": "assets/carta/cerveza-bodega-barril.jpg",
    "categoria": "bebidas",
    "nombre": "Cerveza de Bodega / Cruzcampo Barril",
    "descripcion": "Cañón o maceta bien tirada, además de tercios de Estrella Galicia o Cruzcampo.",
    "precio": "1,80 € / 2,80 €",
    "etiqueta": "Bodega",
    "alergenos": [
      "gluten"
    ]
  },
  {
    "id": "vinos-y-refrescos",
    "img": "assets/carta/vinos-y-refrescos.jpg",
    "categoria": "bebidas",
    "nombre": "Vinos, Refrescos y Café",
    "descripcion": "Variedad de vinos de bodega (consultar), refrescos (1,50 €), café (1,30 €) y agua (1,50 €).",
    "precio": "Desde 1,30 €",
    "etiqueta": "",
    "alergenos": [
      "sulfitos"
    ]
  }
];

const ALLERGEN_LABELS = {
  gluten: "🌾 Gluten",
  lacteos: "🥛 Lácteos",
  huevo: "🥚 Huevo",
  pescado: "🐟 Pescado",
  crustaceos: "🦐 Crustáceos",
  moluscos: "🐙 Moluscos",
  frutos_secos: "🥜 Frutos Secos",
  sulfitos: "🍷 Sulfitos"
};

document.addEventListener("DOMContentLoaded", () => {
  const menuGrid = document.getElementById("menu-grid");
  const resultsCount = document.getElementById("results-count");
  const emptyState = document.getElementById("empty-state");
  const categoryBtns = document.querySelectorAll(".cat-btn");
  const searchInput = document.getElementById("menu-search");
  const allergenCheckboxes = document.querySelectorAll("#allergen-filters input[type='checkbox']");
  const resetAllergensBtn = document.getElementById("reset-allergens");
  const clearAllBtn = document.getElementById("clear-all-btn");

  let activeCategory = "todos";
  let searchQuery = "";
  let excludedAllergens = [];

  function renderMenu() {
    const filtered = MENU_ITEMS.filter((item) => {
      const matchesCat = activeCategory === "todos" || item.categoria === activeCategory;
      const matchesSearch =
        item.nombre.toLowerCase().includes(searchQuery) ||
        item.descripcion.toLowerCase().includes(searchQuery);
      const hasExcludedAllergen = excludedAllergens.some((al) =>
        item.alergenos.includes(al)
      );
      return matchesCat && matchesSearch && !hasExcludedAllergen;
    });

    resultsCount.textContent =
      filtered.length === 1
        ? "Mostrando 1 especialidad"
        : `Mostrando ${filtered.length} especialidades`;

    if (filtered.length === 0) {
      menuGrid.innerHTML = "";
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;
    menuGrid.innerHTML = filtered
      .map((item) => {
        const badgeHtml = item.etiqueta ? `<span class="dish-badge">${item.etiqueta}</span>` : "";
        const allergensHtml =
          item.alergenos.length > 0
            ? item.alergenos.map((al) => `<span class="tag-allergen">${ALLERGEN_LABELS[al] || al}</span>`).join("")
            : `<span class="tag-safe">✓ Sin alérgenos declarados</span>`;

        return `
          <article class="dish-card">
            <div class="dish-img-wrap">
              ${badgeHtml}
              <img src="${item.img}" alt="${item.nombre} - Bar Las Cañadas" loading="lazy" />
            </div>
            <div class="dish-body">
              <div class="dish-top">
                <h3 class="dish-title">${item.nombre}</h3>
                <span class="dish-price">${item.precio}</span>
              </div>
              <p class="dish-desc">${item.descripcion}</p>
              <div class="dish-allergens">${allergensHtml}</div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  categoryBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      categoryBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.dataset.category;
      renderMenu();
    });
  });

  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value.trim().toLowerCase();
    renderMenu();
  });

  allergenCheckboxes.forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
      excludedAllergens = Array.from(allergenCheckboxes).filter((cb) => cb.checked).map((cb) => cb.value);
      resetAllergensBtn.hidden = excludedAllergens.length === 0;
      renderMenu();
    });
  });

  resetAllergensBtn.addEventListener("click", () => {
    allergenCheckboxes.forEach((cb) => (cb.checked = false));
    excludedAllergens = [];
    resetAllergensBtn.hidden = true;
    renderMenu();
  });

  clearAllBtn.addEventListener("click", () => {
    activeCategory = "todos";
    searchQuery = "";
    searchInput.value = "";
    categoryBtns.forEach((b) => b.classList.remove("active"));
    categoryBtns[0].classList.add("active");
    allergenCheckboxes.forEach((cb) => (cb.checked = false));
    excludedAllergens = [];
    resetAllergensBtn.hidden = true;
    renderMenu();
  });

  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("nav-links");
  hamburger.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    hamburger.setAttribute("aria-expanded", isOpen);
  });
  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");
    });
  });

  const dateInput = document.getElementById("booking-date");
  if (dateInput) {
    const today = new Date().toISOString().split("T")[0];
    dateInput.min = today;
    dateInput.value = today;
  }

  const bookingForm = document.getElementById("booking-form");
  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("client-name").value.trim();
      const date = document.getElementById("booking-date").value;
      const guests = document.getElementById("booking-guests").value;
      const notes = document.getElementById("booking-notes").value.trim();

      let msg = `¡Hola Bar Las Cañadas! 👋 Soy *${name}* y me gustaría consultar disponibilidad:

📅 *Fecha:* ${date}
👥 *Personas:* ${guests}`;
      if (notes) msg += `
📝 *Notas / Encargo:* ${notes}`;

      window.open(`https://wa.me/34697433530?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
    });
  }

  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  renderMenu();
});
