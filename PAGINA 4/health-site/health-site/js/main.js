/* =========================================================
   RENDERIZADO POR PÁGINA
   Cada función busca su contenedor por id; si no existe en la
   página actual, simplemente no hace nada.
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  updateCartCountBadge();
  setupNavToggle();
  setupDropdowns();
  setupSearchBar();
  renderCategoryGrid();
  renderBrandStrip();
  renderCategoryProductGrid();
  renderProductDetail();
  renderCartPage();
  renderCheckoutPage();
});

// ---------- Menú móvil ----------
function setupNavToggle() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".main-nav");
  if (!toggle || !nav) return;
  toggle.addEventListener("click", () => nav.classList.toggle("open"));
}

// ---------- Submenús desplegables (Uniformes, Dispositivos, etc.) ----------
function setupDropdowns() {
  const items = document.querySelectorAll(".nav-item.has-dropdown");
  items.forEach((item) => {
    const trigger = item.querySelector(".nav-link");
    if (!trigger) return;
    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = item.classList.contains("open");
      items.forEach((i) => i.classList.remove("open"));
      if (!isOpen) item.classList.add("open");
    });
  });
  // Cierra cualquier submenú abierto si se hace clic fuera del menú
  document.addEventListener("click", () => {
    items.forEach((i) => i.classList.remove("open"));
  });
}

// ---------- Barra de búsqueda del header ----------
function setupSearchBar() {
  const toggle = document.getElementById("search-toggle");
  const bar = document.getElementById("search-bar");
  const form = document.getElementById("search-form");
  const input = document.getElementById("search-input");
  if (!toggle || !bar) return;

  toggle.addEventListener("click", () => {
    bar.classList.toggle("open");
    if (bar.classList.contains("open") && input) input.focus();
  });

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = (input.value || "").trim();
      if (!q) return;
      window.location.href = `categoria.html?buscar=${encodeURIComponent(q)}`;
    });
  }
}

// ---------- Home: grid de categorías ----------
function renderCategoryGrid() {
  const container = document.getElementById("category-grid");
  if (!container) return;
  container.innerHTML = CATEGORIES.map(
    (cat) => `
    <a class="category-card" href="categoria.html?cat=${cat.id}">
      <div class="category-photo">
        <img src="${cat.foto || "assets/placeholder.svg"}"
             onerror="this.src='assets/placeholder.svg'"
             alt="Categoría ${cat.nombre}" loading="lazy">
      </div>
      <div class="category-name">${cat.nombre}</div>
    </a>`
  ).join("");
}

// ---------- Franja de marcas (home) ----------
function renderBrandStrip() {
  const container = document.getElementById("brand-track");
  if (!container) return;
  container.innerHTML = BRANDS.map(
    (b) => `
    <a href="categoria.html?marca=${b.id}" title="${b.nombre}">
      <img src="${b.logo || "assets/placeholder.svg"}"
           onerror="this.src='assets/placeholder.svg'"
           alt="Marca ${b.nombre}" loading="lazy">
    </a>`
  ).join("");
}

// ---------- Página de categoría: grid de productos + filtros ----------
function renderCategoryProductGrid() {
  const container = document.getElementById("product-grid");
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const catParam = params.get("cat");
  const brandParam = params.get("marca");
  const searchParam = params.get("buscar");

  const titleEl = document.getElementById("category-title");
  const breadcrumbEl = document.getElementById("category-breadcrumb-current");
  const brandSelect = document.getElementById("filter-brand");

  // Título de la página según la categoría o la búsqueda
  const cat = catParam ? getCategoryById(catParam) : null;
  let titulo = "Todos los productos";
  if (cat) titulo = cat.nombre;
  if (searchParam) titulo = `Resultados para "${searchParam}"`;
  if (titleEl) titleEl.textContent = titulo;
  if (breadcrumbEl) breadcrumbEl.textContent = titulo;

  // Poblar el filtro de marcas dinámicamente
  if (brandSelect) {
    brandSelect.innerHTML =
      `<option value="">Todas las marcas</option>` +
      BRANDS.map((b) => `<option value="${b.id}">${b.nombre}</option>`).join("");
    if (brandParam) brandSelect.value = brandParam;
    brandSelect.addEventListener("change", () => applyFilters(catParam, null, searchParam));
  }

  applyFilters(catParam, brandParam, searchParam);
}

function applyFilters(catParam, brandParamInicial, searchParam) {
  const container = document.getElementById("product-grid");
  const brandSelect = document.getElementById("filter-brand");
  const brandParam = brandSelect ? brandSelect.value : brandParamInicial;

  let list = PRODUCTS;
  if (catParam) list = list.filter((p) => p.categoriaId === catParam);
  if (brandParam) list = list.filter((p) => p.marcaId === brandParam);
  if (searchParam) {
    const q = searchParam.toLowerCase();
    list = list.filter((p) => p.nombre.toLowerCase().includes(q));
  }

  if (list.length === 0) {
    container.innerHTML = `<div class="empty-state">No encontramos productos con estos filtros. Prueba quitando alguno.</div>`;
    return;
  }

  container.innerHTML = list
    .map((p) => {
      const brand = getBrandById(p.marcaId);
      const foto = (p.fotos && p.fotos[0]) || "assets/placeholder.svg";
      return `
      <article class="product-card">
        <a class="product-photo" href="producto.html?id=${p.id}">
          <img src="${foto}" onerror="this.src='assets/placeholder.svg'" alt="${p.nombre}" loading="lazy">
        </a>
        <div class="product-info">
          <span class="product-brand">${brand ? brand.nombre : ""}</span>
          <a href="producto.html?id=${p.id}" class="product-name">${p.nombre}</a>
          <span class="product-price">${formatCOP(p.precio)}</span>
          <a class="btn btn-secondary btn-block" href="producto.html?id=${p.id}">Ver detalle</a>
        </div>
      </article>`;
    })
    .join("");
}

// ---------- Ficha de producto ----------
let selectedTalla = null;
let selectedColor = null;

function renderProductDetail() {
  const wrapper = document.getElementById("product-detail-root");
  if (!wrapper) return;

  const params = new URLSearchParams(window.location.search);
  const product = getProductById(params.get("id"));

  if (!product) {
    wrapper.innerHTML = `<div class="empty-state">Este producto no existe o fue removido. <a href="categoria.html">Ver catálogo</a>.</div>`;
    return;
  }

  const brand = getBrandById(product.marcaId);
  const fotos = product.fotos && product.fotos.length ? product.fotos : ["assets/placeholder.svg"];
  selectedTalla = product.tallas[0] || null;
  selectedColor = product.colores[0] || null;

  document.title = `${product.nombre} · Health Company`;
  const bcEl = document.getElementById("product-breadcrumb-current");
  if (bcEl) bcEl.textContent = product.nombre;

  wrapper.innerHTML = `
    <div class="gallery">
      <div class="gallery-main">
        <img id="gallery-main-img" src="${fotos[0]}" onerror="this.src='assets/placeholder.svg'" alt="${product.nombre}">
      </div>
      <div class="gallery-thumbs">
        ${fotos
          .map(
            (f, i) => `
          <button type="button" data-thumb="${f}">
            <img src="${f}" onerror="this.src='assets/placeholder.svg'" alt="Vista ${i + 1} de ${product.nombre}">
          </button>`
          )
          .join("")}
      </div>
    </div>
    <div class="detail-info">
      <span class="detail-brand">${brand ? brand.nombre : ""}</span>
      <h1>${product.nombre}</h1>
      <div class="detail-price">${formatCOP(product.precio)}</div>

      ${
        product.tallas.length
          ? `<div class="option-block">
              <label>Talla</label>
              <div class="swatch-row" id="talla-row">
                ${product.tallas
                  .map(
                    (t, i) =>
                      `<button type="button" data-talla="${t}" aria-pressed="${i === 0}">${t}</button>`
                  )
                  .join("")}
              </div>
            </div>`
          : ""
      }

      ${
        product.colores.length
          ? `<div class="option-block">
              <label>Color</label>
              <div class="swatch-row" id="color-row">
                ${product.colores
                  .map(
                    (c, i) =>
                      `<button type="button" data-color="${c}" aria-pressed="${i === 0}">${c}</button>`
                  )
                  .join("")}
              </div>
            </div>`
          : ""
      }

      <div class="option-block">
        <label>Cantidad</label>
        <div class="qty-row">
          <button type="button" id="qty-minus">−</button>
          <input type="number" id="qty-input" value="1" min="1">
          <button type="button" id="qty-plus">+</button>
        </div>
      </div>

      <button class="btn btn-primary" id="add-to-cart-btn">Agregar al carrito</button>
      <p id="add-to-cart-feedback" style="color:var(--color-teal-dark); font-weight:600; margin-top:10px; display:none;">
        Producto agregado al carrito.
      </p>

      <div class="detail-desc">
        <h3>Descripción</h3>
        <p>${product.descripcion}</p>
      </div>
    </div>
  `;

  // Miniaturas
  wrapper.querySelectorAll("[data-thumb]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById("gallery-main-img").src = btn.dataset.thumb;
    });
  });

  // Selección de talla
  wrapper.querySelectorAll("#talla-row button").forEach((btn) => {
    btn.addEventListener("click", () => {
      wrapper.querySelectorAll("#talla-row button").forEach((b) => b.setAttribute("aria-pressed", "false"));
      btn.setAttribute("aria-pressed", "true");
      selectedTalla = btn.dataset.talla;
    });
  });

  // Selección de color
  wrapper.querySelectorAll("#color-row button").forEach((btn) => {
    btn.addEventListener("click", () => {
      wrapper.querySelectorAll("#color-row button").forEach((b) => b.setAttribute("aria-pressed", "false"));
      btn.setAttribute("aria-pressed", "true");
      selectedColor = btn.dataset.color;
    });
  });

  // Cantidad
  const qtyInput = document.getElementById("qty-input");
  document.getElementById("qty-minus").addEventListener("click", () => {
    qtyInput.value = Math.max(1, parseInt(qtyInput.value || "1", 10) - 1);
  });
  document.getElementById("qty-plus").addEventListener("click", () => {
    qtyInput.value = parseInt(qtyInput.value || "1", 10) + 1;
  });

  // Agregar al carrito
  document.getElementById("add-to-cart-btn").addEventListener("click", () => {
    const cantidad = Math.max(1, parseInt(qtyInput.value || "1", 10));
    addToCart(product.id, selectedTalla, selectedColor, cantidad);
    const feedback = document.getElementById("add-to-cart-feedback");
    feedback.style.display = "block";
    setTimeout(() => (feedback.style.display = "none"), 2500);
  });
}

// ---------- Página de carrito ----------
function renderCartPage() {
  const body = document.getElementById("cart-body");
  if (!body) return;

  const items = readCart();

  if (items.length === 0) {
    document.getElementById("cart-empty").style.display = "block";
    document.getElementById("cart-filled").style.display = "none";
    return;
  }
  document.getElementById("cart-empty").style.display = "none";
  document.getElementById("cart-filled").style.display = "grid";

  body.innerHTML = items
    .map((item, index) => {
      const product = getProductById(item.productId);
      if (!product) return "";
      const foto = (product.fotos && product.fotos[0]) || "assets/placeholder.svg";
      const subtotal = product.precio * item.cantidad;
      return `
      <tr>
        <td>
          <div class="cart-item-photo">
            <img src="${foto}" onerror="this.src='assets/placeholder.svg'" alt="${product.nombre}">
          </div>
        </td>
        <td>
          <div class="cart-item-name">${product.nombre}</div>
          <div class="cart-item-variant">${[item.talla, item.color].filter(Boolean).join(" · ")}</div>
          <button class="remove-link" data-remove="${index}">Quitar</button>
        </td>
        <td>
          <input type="number" min="1" value="${item.cantidad}" data-qty="${index}" style="width:60px; padding:6px; border:1px solid var(--color-line); border-radius:6px;">
        </td>
        <td>${formatCOP(product.precio)}</td>
        <td><strong>${formatCOP(subtotal)}</strong></td>
      </tr>`;
    })
    .join("");

  body.querySelectorAll("[data-remove]").forEach((btn) => {
    btn.addEventListener("click", () => {
      removeCartItem(parseInt(btn.dataset.remove, 10));
      renderCartPage();
    });
  });
  body.querySelectorAll("[data-qty]").forEach((input) => {
    input.addEventListener("change", () => {
      updateCartItemQuantity(parseInt(input.dataset.qty, 10), parseInt(input.value, 10));
      renderCartPage();
    });
  });

  document.getElementById("cart-subtotal").textContent = formatCOP(cartSubtotal());
  document.getElementById("cart-total").textContent = formatCOP(cartSubtotal());
}

// ---------- Página de checkout ----------
function renderCheckoutPage() {
  const summary = document.getElementById("checkout-summary");
  if (!summary) return;

  const items = readCart();
  if (items.length === 0) {
    summary.innerHTML = `<p>Tu carrito está vacío. <a href="categoria.html">Ver catálogo</a>.</p>`;
    const form = document.getElementById("checkout-form");
    if (form) form.style.display = "none";
    return;
  }

  summary.innerHTML =
    items
      .map((item) => {
        const product = getProductById(item.productId);
        if (!product) return "";
        return `<div class="order-line">
          <span>${product.nombre} (${[item.talla, item.color].filter(Boolean).join(" · ")}) x${item.cantidad}</span>
          <span>${formatCOP(product.precio * item.cantidad)}</span>
        </div>`;
      })
      .join("") +
    `<div class="summary-row total"><span>Total</span><span>${formatCOP(cartSubtotal())}</span></div>`;

  const form = document.getElementById("checkout-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = document.getElementById("chk-nombre").value.trim();
    const telefono = document.getElementById("chk-telefono").value.trim();
    const direccion = document.getElementById("chk-direccion").value.trim();
    const notas = document.getElementById("chk-notas").value.trim();

    if (!nombre || !telefono || !direccion) return;

    const detalle = items
      .map((item) => {
        const product = getProductById(item.productId);
        return product
          ? `- ${product.nombre} (${[item.talla, item.color].filter(Boolean).join(" · ")}) x${item.cantidad}`
          : "";
      })
      .join("%0A");

    // NOTA: reemplaza el número de WhatsApp por el número real de la tienda.
    const numeroWhatsApp = "573000000000"; // <-- NÚMERO DE WHATSAPP DE LA TIENDA
    const mensaje =
      `Hola, quiero hacer este pedido:%0A${detalle}%0A%0ATotal: ${formatCOP(cartSubtotal())}%0A%0A` +
      `Nombre: ${encodeURIComponent(nombre)}%0ATeléfono: ${encodeURIComponent(telefono)}%0ADirección: ${encodeURIComponent(direccion)}` +
      (notas ? `%0ANotas: ${encodeURIComponent(notas)}` : "");

    window.open(`https://wa.me/${numeroWhatsApp}?text=${mensaje}`, "_blank");
  });
}
