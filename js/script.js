
/* ==========================================
   FOODIEHUB - COMPLETE FIXED JAVASCRIPT
   ========================================== */

const CART_KEY = "foodiehub_cart_v1";

/* GET CART */

function getCart() {
    try {
        const savedCart = localStorage.getItem(CART_KEY);
        const cart = savedCart ? JSON.parse(savedCart) : [];

        return Array.isArray(cart) ? cart : [];
    } catch (error) {
        return [];
    }
}

/* SAVE CART */

function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartCount();
}

/* CART COUNT */

function updateCartCount() {
    const cart = getCart();

    const count = cart.reduce(function (sum, item) {
        return sum + (Number(item.quantity) || 1);
    }, 0);

    document.querySelectorAll(
        "#cart-count, .cart-count, [data-cart-count]"
    ).forEach(function (element) {
        element.textContent = count;
    });
}

/* ADD ITEM */

function addToCart(name, price) {
    const cart = getCart();
    const existingItem = cart.find(function (item) {
        return item.name === name;
    });

    if (existingItem) {
        existingItem.quantity =
            (Number(existingItem.quantity) || 1) + 1;
    } else {
        cart.push({
            name: name,
            price: Number(price),
            quantity: 1
        });
    }

    saveCart(cart);
    renderCart();

    alert(name + " added to your cart!");
}

/* CATEGORY FILTERS */

function setupCategoryFilters() {
    const buttons = document.querySelectorAll(
        ".category-btn[data-filter]"
    );

    const cards = document.querySelectorAll(
        ".food-card[data-category]"
    );

    buttons.forEach(function (button) {
        button.addEventListener("click", function () {
            const selected = button.dataset.filter;

            buttons.forEach(function (item) {
                item.classList.remove("active");
            });

            button.classList.add("active");

            cards.forEach(function (card) {
                const category = card.dataset.category;

                card.style.display =
                    selected === "all" || selected === category
                        ? ""
                        : "none";
            });
        });
    });
}

/* ADD TO CART BUTTONS */

function setupAddToCartButtons() {
    document.querySelectorAll(".add-to-cart").forEach(
        function (button) {
            button.addEventListener("click", function (event) {
                event.preventDefault();

                const name = button.getAttribute("data-name");
                const priceText = button.getAttribute("data-price");
                const price = Number(priceText);

                if (
                    !name ||
                    priceText === null ||
                    priceText.trim() === "" ||
                    !Number.isFinite(price) ||
                    price < 0
                ) {
                    alert("Please check this product's name and price.");
                    return;
                }

                addToCart(name, price);
            });
        }
    );
}

/* DISPLAY CART */

function renderCart() {
    const container = document.getElementById("cart-items");
    const totalElement = document.getElementById("cart-total");

    if (!container || !totalElement) {
        return;
    }

    const cart = getCart();
    container.innerHTML = "";

    if (cart.length === 0) {
        const empty = document.createElement("div");
        empty.className = "empty-cart";

        const heading = document.createElement("h3");
        heading.textContent = "Your cart is empty!";

        const message = document.createElement("p");
        message.textContent = "Please add some food from our menu.";

        const link = document.createElement("a");
        link.href = "menu.html";
        link.className = "btn btn-primary";
        link.textContent = "Explore Menu";

        empty.append(heading, message, link);
        container.appendChild(empty);

        totalElement.textContent = "Rs 0";
        updateCartCount();
        return;
    }

    let total = 0;

    cart.forEach(function (item, index) {
        const price = Number(item.price) || 0;
        const quantity = Number(item.quantity) || 1;

        total += price * quantity;

        const row = document.createElement("div");
        row.className = "cart-item";

        const details = document.createElement("div");

        const heading = document.createElement("h3");
        heading.textContent = item.name;

        const priceText = document.createElement("p");
        priceText.textContent =
            "Rs " + price + " × " + quantity;

        details.append(heading, priceText);

        const controls = document.createElement("div");
        controls.className = "quantity-controls";

        const minus = document.createElement("button");
        minus.type = "button";
        minus.textContent = "−";
        minus.addEventListener("click", function () {
            changeQuantity(index, -1);
        });

        const quantityText = document.createElement("span");
        quantityText.textContent = quantity;

        const plus = document.createElement("button");
        plus.type = "button";
        plus.textContent = "+";
        plus.addEventListener("click", function () {
            changeQuantity(index, 1);
        });

        const remove = document.createElement("button");
        remove.type = "button";
        remove.className = "remove-item";
        remove.textContent = "Remove";
        remove.addEventListener("click", function () {
            removeFromCart(index);
        });

        controls.append(minus, quantityText, plus, remove);
        row.append(details, controls);
        container.appendChild(row);
    });

    totalElement.textContent = "Rs " + total;
    updateCartCount();
}

/* CHANGE QUANTITY */

function changeQuantity(index, amount) {
    const cart = getCart();

    if (!cart[index]) {
        return;
    }

    cart[index].quantity =
        (Number(cart[index].quantity) || 1) + amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    saveCart(cart);
    renderCart();
}

/* REMOVE ITEM */

function removeFromCart(index) {
    const cart = getCart();

    if (index < 0 || index >= cart.length) {
        return;
    }

    cart.splice(index, 1);
    saveCart(cart);
    renderCart();
}

/* DEMO FORMS */

function setupDemoForms() {
    document.querySelectorAll("[data-demo-form]").forEach(
        function (form) {
            form.addEventListener("submit", function (event) {
                event.preventDefault();

                alert(
                    "Thank you! This is a demo website. " +
                    "Your form has not been sent to a real server."
                );

                form.reset();
            });
        }
    );
}

/* INITIALIZE */

function initializeFoodieHub() {
    setupCategoryFilters();
    setupAddToCartButtons();
    setupDemoForms();
    updateCartCount();
    renderCart();
}

if (document.readyState === "loading") {
    document.addEventListener(
        "DOMContentLoaded",
        initializeFoodieHub
    );
} else {
    initializeFoodieHub();
}
