const intro = document.getElementById("introScreen");
const counter = document.getElementById("counter");
const bar = document.getElementById("progressBar");
const skip = document.getElementById("skipButton");

let introDone = false;
let introTimer;

document.body.style.overflow = "hidden";

function finishIntro() {
    if (introDone) return;
    introDone = true;
    clearInterval(introTimer);
    counter.textContent = "100";
    bar.style.width = "100%";
    intro.classList.add("hide");
    document.body.style.overflow = "";
}

let number = 0;

introTimer = setInterval(() => {
    number++;
    counter.textContent = number;
    bar.style.width = number + "%";

    if (number >= 100) {
        finishIntro();
    }
}, 20);

skip.addEventListener("click", finishIntro);

const phones = [
    {
        id: 1,
        name: "iPhone 16 Pro Max",
        brand: "Apple",
        price: 18500000,
        image: "16pro.png",
    },
    {
        id: 2,
        name: "iPhone 16 Pro",
        brand: "Apple",
        price: 16500000,
        image: "16.webp",
    },
    {
        id: 3,
        name: "iPhone 15",
        brand: "Apple",
        price: 10500000,
        image: "1phoe.jpg",
    },
    {
        id: 4,
        name: "Galaxy S25 Ultra",
        brand: "Samsung",
        price: 17000000,
        image: "g.png",
    },
    {
        id: 5,
        name: "Galaxy S24 Ultra",
        brand: "Samsung",
        price: 14500000,
        image: "galaXYS24.jpg",
    },
    {
        id: 6,
        name: "Galaxy Z Flip",
        brand: "Samsung",
        price: 12500000,
        image: "galaxy.webp",
    },
    {
        id: 7,
        name: "Xiaomi 15 Ultra",
        brand: "Xiaomi",
        price: 11500000,
        image: "xiaomi15.jpg",
    },
    {
        id: 8,
        name: "Xiaomi 14",
        brand: "Xiaomi",
        price: 8500000,
        image: "xiaomi.webp",
    },
    {
        id: 9,
        name: "Redmi Note 14",
        brand: "Xiaomi",
        price: 3500000,
        image: "redmi.webp",
    },
    {
        id: 10,
        name: "Google Pixel 9 Pro",
        brand: "Google",
        price: 12000000,
        image: "google9.jpg",
    },
    {
        id: 11,
        name: "Google Pixel 8",
        brand: "Google",
        price: 8500000,
        image: "google.jpg",
    },
    {
        id: 12,
        name: "OnePlus 13",
        brand: "OnePlus",
        price: 11000000,
        image: "images.jpg",
    }
];

const grid = document.getElementById("productsGrid");
const productCount = document.getElementById("productCount");
const filterButtons = document.querySelectorAll(".filter");
const searchInput = document.getElementById("searchInput");

let currentBrand = "All";

function money(price) {
    return new Intl.NumberFormat("uz-UZ").format(price) + " UZS";
}

function showPhones() {
    const search = searchInput.value.toLowerCase();

    const result = phones.filter(phone => {
        const brandMatch = currentBrand === "All" || phone.brand === currentBrand;
        const searchMatch = phone.name.toLowerCase().includes(search) ||
            phone.brand.toLowerCase().includes(search);

        return brandMatch && searchMatch;
    });

    grid.innerHTML = "";

    if (result.length === 0) {
        grid.innerHTML = '<p class="empty">No phones found.</p>';
    }

    result.forEach(phone => {
        grid.innerHTML += `
            <div class="card">
                <div class="image">
                    <img src="${phone.image}" alt="${phone.name}">
                </div>
                <div class="info">
                    <p>${phone.brand}</p>
                    <h3>${phone.name}</h3>
                    <div class="price">${money(phone.price)}</div>
                    <button class="add" onclick="addToCart(${phone.id})">
                        <i class="fa-solid fa-bag-shopping"></i> Add to Bag
                    </button>
                </div>
            </div>
        `;
    });

    productCount.textContent = result.length;
}

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(item => item.classList.remove("active"));
        button.classList.add("active");
        currentBrand = button.dataset.brand;
        showPhones();
    });
});

searchInput.addEventListener("input", showPhones);

let cart = JSON.parse(localStorage.getItem("phoneSCart")) || [];

const cartSidebar = document.getElementById("cartSidebar");
const cartOverlay = document.getElementById("cartOverlay");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const sidebarCount = document.getElementById("sidebarCount");
const cartTotal = document.getElementById("cartTotal");

function saveCart() {
    localStorage.setItem("phoneSCart", JSON.stringify(cart));
    renderCart();
}

function addToCart(id) {
    const item = cart.find(phone => phone.id === id);

    if (item) {
        item.quantity++;
    } else {
        cart.push({ id, quantity: 1 });
    }

    saveCart();
    showToast("Added to bag");
}

function changeQuantity(id, amount) {
    const item = cart.find(phone => phone.id === id);
    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(phone => phone.id !== id);
    }

    saveCart();
}

function removeItem(id) {
    cart = cart.filter(phone => phone.id !== id);
    saveCart();
}

function renderCart() {
    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty">Your bag is empty.</p>';
    }

    cart.forEach(item => {
        const phone = phones.find(product => product.id === item.id);
        if (!phone) return;

        total += phone.price * item.quantity;
        count += item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">
                <img src="${phone.image}" alt="${phone.name}">
                <div>
                    <h4>${phone.name}</h4>
                    <p>${money(phone.price)}</p>
                    <div class="qty">
                        <button onclick="changeQuantity(${phone.id}, -1)">−</button>
                        <span>${item.quantity}</span>
                        <button onclick="changeQuantity(${phone.id}, 1)">+</button>
                    </div>
                </div>
                <button class="remove" onclick="removeItem(${phone.id})">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        `;
    });

    cartCount.textContent = count;
    sidebarCount.textContent = count;
    cartTotal.textContent = money(total);
}

function openBag() {
    cartSidebar.classList.add("show");
    cartOverlay.classList.add("show");
}

function closeBag() {
    cartSidebar.classList.remove("show");
    cartOverlay.classList.remove("show");
}

document.getElementById("openCart").addEventListener("click", openBag);
document.getElementById("closeCart").addEventListener("click", closeBag);
cartOverlay.addEventListener("click", closeBag);

document.getElementById("checkoutButton").addEventListener("click", () => {
    if (cart.length === 0) {
        showToast("Your bag is empty");
        return;
    }

    showToast("Your order has been placed in Website");
});

let toastTimer;

function showToast(message) {
    const toast = document.getElementById("toast");
    document.getElementById("toastText").textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

const themeButton = document.getElementById("themeButton");

function updateTheme() {
    const light = document.body.classList.contains("light-mode");

    themeButton.innerHTML = light
        ? '<i class="fa-solid fa-sun"></i>'
        : '<i class="fa-solid fa-moon"></i>';

    localStorage.setItem("phoneTheme", light ? "light" : "dark");
}

if (localStorage.getItem("phoneTheme") === "light") {
    document.body.classList.add("light-mode");
}

updateTheme();

themeButton.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
    updateTheme();
});

const menuButton = document.getElementById("menuButton");
const navbar = document.getElementById("navbar");

menuButton.addEventListener("click", () => {
    navbar.classList.toggle("show");
    menuButton.innerHTML = navbar.classList.contains("show")
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';
});

navbar.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("show");
        menuButton.innerHTML = '<i class="fa-solid fa-bars"></i>';
    });
});

document.getElementById("contactForm").addEventListener("submit", event => {
    event.preventDefault();
    event.target.reset();
    showToast("Message received in demo");
});

const backTop = document.getElementById("backTop");

window.addEventListener("scroll", () => {
    backTop.classList.toggle("show", window.scrollY > 500);
});

backTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeBag();
        navbar.classList.remove("show");
    }
});

showPhones();
renderCart();