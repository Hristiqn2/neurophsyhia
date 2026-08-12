// ==========================================
// 1. ДАННИ ЗА ПРОДУКТИТЕ И РЕЧНИК С ЕЗИЦИ
// ==========================================
const products = [
    { id: 1, name: "Продукт 1", category: "герои", price: 25.00 },
    { id: 2, name: "Продукт 2", category: "колекции", price: 40.00 },
    { id: 3, name: "Продукт 3", category: "герои", price: 18.50 },
    { id: 4, name: "Продукт 4", category: "колекции", price: 55.00 }
];

const translations = {
    bg: {
        home: "Начало",
        contacts: "Контакти",
        cart: "Кошница",
        cartTitle: "Вашата покупателна кошница",
        cartDesc: "Прегледайте избраните от вас артикули преди финализиране.",
        emptyCart: "Кошницата ви в момента е празна.",
        promoPlaceholder: "Въведете вашия промо код",
        applyBtn: "Приложи",
        total: "Обща сума:",
        finalizeBtn: "Финализирай поръчката",
        quickLinks: "Бързи връзки",
        successOrder: "Благодарим ви за поръчката! Очаквайте обаждане за потвърждение.",
        emptyAlert: "Кошницата ви е празна!"
    },
    en: {
        home: "Home",
        contacts: "Contacts",
        cart: "Basket",
        cartTitle: "Your shopping cart",
        cartDesc: "Review your selected items before finalizing.",
        emptyCart: "Your cart is currently empty.",
        promoPlaceholder: "Enter your promo code",
        applyBtn: "Apply",
        total: "Total amount:",
        finalizeBtn: "Finalize the order",
        quickLinks: "Quick links",
        successOrder: "Thank you for your order! Expect a call for confirmation.",
        emptyAlert: "Your cart is empty!"
    }
};

// ==========================================
// 2. ОБЕДИНЕНА ИНИЦИАЛИЗАЦИЯ ПРИ ЗАРЕЖДАНЕ (window.onload)
// ==========================================
window.onload = function() {
    // A. Смяна на банерите (Слайдер)
    let currentSlide = 0;
    const slides = document.querySelectorAll('.banner-slide');

    function nextSlide() {
        if (slides.length > 0) {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add('active');
        }
    }

    if (slides.length > 0) {
        setInterval(nextSlide, 4000);
    }

    // Б. Рендериране на продуктите в index.html
    renderProducts('all');

    // В. Управление на модалния прозорец за вход/регистрация
    const modal = document.getElementById('authModal');
    const profileBtn = document.getElementById('profileBtn');
    const closeBtn = document.querySelector('.close-btn');

    if (profileBtn && modal) {
        profileBtn.onclick = function() {
            modal.style.display = "flex";
        };
    }

    if (closeBtn && modal) {
        closeBtn.onclick = function() {
            modal.style.display = "none";
        };
    }

    window.onclick = function(event) {
        if (event.target === modal) {
            modal.style.display = "none";
        }
    };

    // Г. Обновяване на количката и зареждане на кошницата
    updateCartDisplay();
    loadCartPage();
};

// ==========================================
// 3. ФУНКЦИИ ЗА ПРОДУКТИ И ФИЛТРИРАНЕ
// ==========================================
function renderProducts(filter = 'all') {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;

    productsGrid.innerHTML = "";
    
    const filteredProducts = filter === 'all' 
        ? products 
        : products.filter(p => p.category === filter);

    filteredProducts.forEach(product => {
        const card = document.createElement('div');
        card.classList.add('product-card');
        card.innerHTML = `
            <div class="img-placeholder">Снимка скоро</div>
            <div class="product-title">${product.name}</div>
            <div class="product-price">${product.price.toFixed(2)} лв.</div>
            <button class="buy-btn" onclick="addToCart('${product.name}', ${product.price})">Купи</button>
        `;
        productsGrid.appendChild(card);
    });
}

function filterProducts(category) {
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    if (event && event.target) {
        event.target.classList.add('active');
    }
    renderProducts(category);
}

// ==========================================
// 4. ФУНКЦИИ ЗА КОЛИЧКАТА И РЕГИСТРАЦИЯТА
// ==========================================
function addToCart(productName, productPrice) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    let existingItem = cart.find(item => item.name === productName);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ name: productName, price: productPrice, quantity: 1 });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    updateCartDisplay();
    alert(`Успешно добавихте "${productName}" в кошницата!`);
}

function updateCartDisplay() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartElement = document.getElementById('cartCount');
    if (cartElement) {
        cartElement.innerText = cart.length;
    }
}

function loadCartPage() {
    const cartItemsList = document.getElementById('cartItemsList');
    const cartTotalPrice = document.getElementById('cartTotalPrice');
    
    if (!cartItemsList) return;

    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    if (cart.length === 0) {
        cartItemsList.innerHTML = '<p style="color: var(--text-muted); text-align: center;">Кошницата ви в момента е празна.</p>';
        if (cartTotalPrice) cartTotalPrice.innerText = '0.00 лв.';
        return;
    }

    let html = '<ul style="list-style: none; padding: 0;">';
    let total = 0;

    cart.forEach((item, index) => {
    total += item.price * item.quantity;
    html += `<li style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; font-weight: 500">
        <span>${item.name}</span>
        <div style="display: flex; align-items: center; gap: 10px;">
            <button onclick="changeQuantity(${index}, -1)" style="padding: 2px 8px; cursor: pointer;">-</button>
            <span>${item.quantity}</span>
            <button onclick="changeQuantity(${index}, 1)" style="padding: 2px 8px; cursor: pointer;">+</button>
        </div>
        <span>${(item.price * item.quantity).toFixed(2)} лв.</span>
    </li>`;
});

html += `</ul>`;
cartItemsList.innerHTML = html;
if (cartTotalPrice) cartTotalPrice.innerText = total.toFixed(2) + ' лв.';
}

function applyCartPromo() {
    const promoInput = document.getElementById('promoInput').value.trim();
    const cartDiscountMsg = document.getElementById('cartDiscountMsg');
    const cartTotalPrice = document.getElementById('cartTotalPrice');

    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    if (total === 0) {
        cartDiscountMsg.style.color = "#e74c3c";
        cartDiscountMsg.innerText = "Кошницата е празна, не може да приложите код.";
        return;
    }

    if (promoInput.startsWith("WELCOME-")) {
        let discountedTotal = total * 0.9; // 10% отстъпка
        cartTotalPrice.innerHTML = `<span style="text-decoration: line-through; color: #7f8c8d; font-size: 14px;">${total.toFixed(2)} лв.</span> ${discountedTotal.toFixed(2)} лв.`;
        cartDiscountMsg.style.color = "#27ae60";
        cartDiscountMsg.innerText = "Успешно приложена 10% отстъпка от вашия промо код!";
    } else {
        cartDiscountMsg.style.color = "#e74c3c";
        cartDiscountMsg.innerText = "Невалиден промо код!";
    }
}

function checkoutOrder() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart.length === 0) {
        alert("Количката ви е празна!");
        return;
    }

    let name = document.getElementById('checkoutName').value;
    let phone = document.getElementById('checkoutPhone').value;
    let address = document.getElementById('checkoutAddress').value;
    let shipping = document.getElementById('shippingMethod').value;
    let note = document.getElementById('checkoutNote') ? document.getElementById('checkoutNote').value : '';

    if (!name || !phone || !address) {
        alert("Моля, попълнете задължителните полета (Имена, Телефон и Адрес)!");
        return;
    }
 
    const phoneRegex = /^[0-9]{0,10}$/;
    if (!phoneRegex.test(phone.replace(/\s/g, ''))) {
        alert("Моля, въведете валиден телефонен номер (поне 10 цифри).");
        return;
    }
    alert(`Благодарим ви за поръчката, ${name}!\nЩе бъде изпратена с ${shipping} на адрес: ${address}.\nБележка: ${note || 'няма'}`);
    
   saveCheckoutData();
    localStorage.removeItem('cart');
    location.reload();
}

function handleRegistration(event) {
    event.preventDefault();
    const emailInput = document.getElementById('regEmail');
    const email = emailInput.value.trim();
    const promoResult = document.getElementById('promoResult');

    let registeredEmails = JSON.parse(localStorage.getItem('registeredEmails')) || [];

    if (registeredEmails.includes(email)) {
        promoResult.style.color = "#e74c3c";
        promoResult.innerText = "Този имейл вече е регистриран и е получил своя промо код!";
        return;
    }

    const randomCode = "WELCOME-" + Math.floor(1000 + Math.random() * 9000);
    registeredEmails.push(email);
    localStorage.setItem('registeredEmails', JSON.stringify(registeredEmails));

    promoResult.style.color = "#27ae60";
    promoResult.innerHTML = `Успешна регистрация!<br>Вашият еднократен код е: <span style="color: #ff5722; font-size: 18px;">${randomCode}</span>`;
    
    emailInput.value = "";
}

// ==========================================
// 5. ТЪРСАЧКА И СМЯНА НА ЕЗИКА
// ==========================================
function searchAction() {
    const query = document.getElementById('searchInput').value;
    if (query.trim() !== "") {
        alert("Търсите за: " + query);
    } else {
        alert("Моля, въведете текст.");
    }
}

function setLanguage(lang) {
    localStorage.setItem('siteLang', lang);
    applyTranslations(lang);
}

function applyTranslations(lang) {
    const t = translations[lang] || translations['bg'];
    if (document.getElementById('cartTitleText')) {
        document.getElementById('cartTitleText').innerText = t.cartTitle;
    }
}
// Функция за промяна на бройката на продукт в количката (+ или -)
function changeQuantity(index, change) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    if (cart[index]) {
        cart[index].quantity += change;

        // Ако бройката стане 0 или по-малко, изтриваме продукта от количката
        if (cart[index].quantity <= 0) {
            cart.splice(index, 1);
        }

        // Записваме обновения масив обратно в localStorage
        localStorage.setItem('cart', JSON.stringify(cart));
        
        // Презареждаме количката на екрана
        if (typeof loadCartPage === 'function') {
            loadCartPage();
        }
        if (typeof updateCartDisplay === 'function') {
            updateCartDisplay();
        }
    }
}
function clearEntireCart() {
    if (confirm("Сигурни ли сте, че искате да изчистите цялата количка?")) {
        localStorage.removeItem('cart');
        location.reload();
    }
}
// Функция за запазване на данните след успешна поръчка
function saveCheckoutData() {
    const data = {
        name: document.getElementById('checkoutName').value,
        phone: document.getElementById('checkoutPhone').value,
        address: document.getElementById('checkoutAddress').value
    };
    localStorage.setItem('savedCheckoutData', JSON.stringify(data));
}

// Функция за зареждане на данните при отваряне на количката
function loadCheckoutData() {
    const savedData = JSON.parse(localStorage.getItem('savedCheckoutData'));
    if (savedData) {
        if (document.getElementById('checkoutName')) document.getElementById('checkoutName').value = savedData.name || '';
        if (document.getElementById('checkoutPhone')) document.getElementById('checkoutPhone').value = savedData.phone || '';
        if (document.getElementById('checkoutAddress')) document.getElementById('checkoutAddress').value = savedData.address || '';
    }
}

// Извикваме зареждането автоматично, когато страницата се зареди
window.onload = function() {
    loadCheckoutData();
};
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const countElement = document.getElementById('cartCount');
    if (countElement) {
        const totalCount = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
        countElement.innerText = totalCount;
    }
}

// Извикваме функцията при зареждане на страницата
window.addEventListener('load', updateCartCount);
 
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    // Запазваме избора на потребителя в паметта на браузъра
    if (document.body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
    } else {
        localStorage.setItem('theme', 'light');
    }
}

// Зареждане на запазената тема при отваряне на страницата
window.addEventListener('load', () => {
    if (localStorage.getItem('theme') === 'dark') {
        document.body.classList.add('dark-mode');
    }
});
 
function sortProducts(order) {
    // Тук приемаме, че масивът с продукти се казва products (или филтрираните)
    if (typeof filteredProducts === 'undefined') return;
    
    filteredProducts.sort((a, b) => {
        if (order === 'asc') {
            return a.price - b.price;
        } else {
            return b.price - a.price;
        }
    });
    
    // Презареждаме рендването на продуктите (използваме твоята съществуваща функция renderProducts)
    renderProducts(); 
}

function toggleFilterMenu() {
    const menu = document.getElementById('filterMenu');
    if (menu.style.display === 'none' || menu.style.display === '') {
        menu.style.display = 'flex';
    } else {
        menu.style.display = 'none';
    }
}