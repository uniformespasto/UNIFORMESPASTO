/* =========================================================
   CARRITO DE COMPRAS
   ---------------------------------------------------------
   No hay pasarela de pago ni servidor: el carrito vive en el
   navegador del visitante (localStorage). El pedido final se
   envía por WhatsApp o correo desde checkout.html.
   ========================================================= */

const CART_KEY = "hc_cart_v1";

function readCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error("No se pudo leer el carrito guardado:", e);
    return [];
  }
}

function saveCart(items) {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
  updateCartCountBadge();
}

function addToCart(productId, talla, color, cantidad) {
  const items = readCart();
  const existing = items.find(
    (i) => i.productId === productId && i.talla === talla && i.color === color
  );
  if (existing) {
    existing.cantidad += cantidad;
  } else {
    items.push({ productId, talla, color, cantidad });
  }
  saveCart(items);
}

function updateCartItemQuantity(index, cantidad) {
  const items = readCart();
  if (!items[index]) return;
  if (cantidad <= 0) {
    items.splice(index, 1);
  } else {
    items[index].cantidad = cantidad;
  }
  saveCart(items);
}

function removeCartItem(index) {
  const items = readCart();
  items.splice(index, 1);
  saveCart(items);
}

function clearCart() {
  saveCart([]);
}

function cartTotalItems() {
  return readCart().reduce((sum, i) => sum + i.cantidad, 0);
}

function cartSubtotal() {
  const items = readCart();
  return items.reduce((sum, i) => {
    const product = getProductById(i.productId);
    return product ? sum + product.precio * i.cantidad : sum;
  }, 0);
}

// Actualiza el número que aparece sobre el ícono del carrito en el header.
function updateCartCountBadge() {
  document.querySelectorAll("[data-cart-count]").forEach((el) => {
    el.textContent = cartTotalItems();
  });
}
