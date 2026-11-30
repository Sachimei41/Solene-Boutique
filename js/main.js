// SOLÈNE BOUTIQUE - CLIENT-SIDE SCRIPTING (Modules 5 & 6)

// 1. LOCAL STORAGE CART HELPERS (Module 6)
function loadCart() {
    const saved = localStorage.getItem("soleneCart");
    return JSON.parse(saved || "[]");
}

function saveCart(cart) {
    localStorage.setItem("soleneCart", JSON.stringify(cart));
}

function updateCartUI() {
    const cart = loadCart();
    const countBadge = document.querySelector("#cart-count");
    if (countBadge) {
        countBadge.textContent = cart.length;
    }

    const cartList = document.querySelector("#cart-items");
    const cartEmpty = document.querySelector("#cart-empty");
    const cartTotal = document.querySelector("#cart-total");

    if (!cartList || !cartTotal) {
        return;
    }

    cartList.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
        cartEmpty.classList.remove("hidden");
    } else {
        cartEmpty.classList.add("hidden");
        for (let i = 0; i < cart.length; i++) {
            const item = cart[i];
            total += item.price;

            const li = document.createElement("li");
            li.textContent = item.name + " — ₱" + item.price.toLocaleString();
            cartList.appendChild(li);
        }
    }

    cartTotal.textContent = "₱" + total.toLocaleString();
}

// 2. PRODUCT CATALOG FILTER & SEARCH (Module 5)
const filterButtons = document.querySelectorAll(".filter-btn");
const searchInput = document.querySelector("#search-input");
const productCards = document.querySelectorAll("#catalog-list .product-card");
const productCount = document.querySelector("#product-count");
const emptyMessage = document.querySelector("#empty-message");

let selectedCategory = "all";

function filterProducts() {
    if (productCards.length === 0) {
        return;
    }

    const keyword = searchInput ? searchInput.value.toLowerCase().trim() : "";
    let visibleCount = 0;

    for (let i = 0; i < productCards.length; i++) {
        const card = productCards[i];
        const category = card.dataset.category;
        const name = card.dataset.name;

        const matchesCategory = selectedCategory === "all" || category === selectedCategory;
        const matchesSearch = name.includes(keyword);

        if (matchesCategory && matchesSearch) {
            card.classList.remove("hidden");
            visibleCount++;
        } else {
            card.classList.add("hidden");
        }
    }

    if (productCount) {
        productCount.textContent = "Showing " + visibleCount + " pieces";
    }

    if (emptyMessage) {
        if (visibleCount === 0) {
            emptyMessage.classList.remove("hidden");
        } else {
            emptyMessage.classList.add("hidden");
        }
    }
}

for (let i = 0; i < filterButtons.length; i++) {
    filterButtons[i].addEventListener("click", function () {
        for (let j = 0; j < filterButtons.length; j++) {
            filterButtons[j].classList.remove("active");
        }
        this.classList.add("active");
        selectedCategory = this.dataset.category;
        filterProducts();
    });
}

if (searchInput) {
    searchInput.addEventListener("input", filterProducts);
}

// 3. ADD TO BAG & SIMULATED CHECKOUT
const addButtons = document.querySelectorAll(".add-to-cart");
for (let i = 0; i < addButtons.length; i++) {
    addButtons[i].addEventListener("click", function () {
        const cart = loadCart();
        cart.push({
            name: this.dataset.name,
            price: Number(this.dataset.price)
        });
        saveCart(cart);
        updateCartUI();

        const originalText = this.textContent;
        this.textContent = "Added to Bag";
        setTimeout(() => {
            this.textContent = originalText;
        }, 900);
    });
}

const clearCartBtn = document.querySelector("#clear-cart-btn");
if (clearCartBtn) {
    clearCartBtn.addEventListener("click", function () {
        localStorage.removeItem("soleneCart");
        updateCartUI();
        const feedback = document.querySelector("#checkout-feedback");
        if (feedback) {
            feedback.classList.add("hidden");
        }
    });
}

const checkoutBtn = document.querySelector("#checkout-btn");
if (checkoutBtn) {
    checkoutBtn.addEventListener("click", function () {
        const cart = loadCart();
        const feedback = document.querySelector("#checkout-feedback");
        if (!feedback) {
            return;
        }

        if (cart.length === 0) {
            feedback.textContent = "Your bag is empty. Please add at least one piece first.";
            feedback.classList.remove("hidden");
            return;
        }

        feedback.textContent = "Simulated Order Placed! Thank you for shopping with Solène (" + cart.length + " item/s).";
        feedback.classList.remove("hidden");
        localStorage.removeItem("soleneCart");
        updateCartUI();
    });
}

// 4. CONTACT US FORM VALIDATION (Module 5)
const contactForm = document.querySelector("#contact-form");
if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const nameInput = document.querySelector("#full-name");
        const emailInput = document.querySelector("#email-address");
        const topicInput = document.querySelector("#topic");
        const messageInput = document.querySelector("#message");

        const nameError = document.querySelector("#name-error");
        const emailError = document.querySelector("#email-error");
        const topicError = document.querySelector("#topic-error");
        const messageError = document.querySelector("#message-error");
        const resultBox = document.querySelector("#form-result");

        nameError.textContent = "";
        emailError.textContent = "";
        topicError.textContent = "";
        messageError.textContent = "";
        resultBox.classList.add("hidden");

        let isValid = true;

        if (nameInput.value.trim() === "") {
            nameError.textContent = "Please enter your full name.";
            isValid = false;
        }

        if (emailInput.value.trim() === "" || !emailInput.checkValidity()) {
            emailError.textContent = "Please enter a valid email address.";
            isValid = false;
        }

        if (topicInput.value === "") {
            topicError.textContent = "Please select an inquiry topic.";
            isValid = false;
        }

        if (messageInput.value.trim().length < 10) {
            messageError.textContent = "Please write a message with at least 10 characters.";
            isValid = false;
        }

        if (isValid) {
            resultBox.textContent = "Thank you, " + nameInput.value.trim() + "! Your message regarding \"" + topicInput.value + "\" has been received (Simulated Confirmation).";
            resultBox.classList.remove("hidden");
            contactForm.reset();
        }
    });
}

// Initialize cart count on every page load
updateCartUI();
