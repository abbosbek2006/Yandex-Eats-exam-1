
let cart = [];

const buttons = document.querySelectorAll(".add-btn");
const cartItemsContainer = document.querySelector(".cart-items");
const totalPriceEl = document.getElementById("total-price");
const servicePriceEl = document.getElementById("service-price");

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const card = btn.closest(".product-card");

    const name = card.querySelector(".name").innerText;
    const priceText = card.querySelector(".price").innerText;
    const price = parseInt(priceText.replace(/[^\d]/g, ""));

    const existing = cart.find(item => item.name === name);

    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ name, price, quantity: 1 });
    }

    renderCart();
  });
});

function renderCart() {
  cartItemsContainer.innerHTML = "";

  const emptyCart = document.querySelector(".empty-cart");

  if (cart.length === 0) {
    emptyCart.style.display = "flex";
  } else {
    emptyCart.style.display = "none";
  }

  let total = 0;

  cart.forEach((item) => {
    total += item.price * item.quantity;

    const div = document.createElement("div");
    div.classList.add("cart-item");

    div.innerHTML = `
      <div>
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">${item.price} so'm x ${item.quantity}</div>
      </div>

      <div class="qty-controls">
        <button class="minus">-</button>
        <span>${item.quantity}</span>
        <button class="plus">+</button>
      </div>
    `;

    const minusBtn = div.querySelector(".minus");
    const plusBtn = div.querySelector(".plus");

    minusBtn.addEventListener("click", () => changeQty(item.name, -1));
    plusBtn.addEventListener("click", () => changeQty(item.name, 1));

    cartItemsContainer.appendChild(div);
  });

  let service = total > 0 ? 4990 : 0;

  totalPriceEl.innerText = total + service;
  servicePriceEl.innerText = service;
}

function changeQty(name, amount) {
  const item = cart.find(i => i.name === name);

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(i => i.name !== name);
  }

  renderCart();
}
