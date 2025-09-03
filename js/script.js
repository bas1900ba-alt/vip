// بيانات المنتجات
const products = [
    { id: 1, name: 'تفاح أحمر', price: 350, image: 'https://via.placeholder.com/150/FF0000/FFFFFF?text=Apple' },
    { id: 2, name: 'برتقال', price: 400, image: 'https://via.placeholder.com/150/FFA500/FFFFFF?text=Orange' },
    { id: 3, name: 'موز', price: 360, image: 'https://via.placeholder.com/150/FFFF00/000000?text=Banana' },
    { id: 4, name: 'عنب', price: 620, image: 'https://via.placeholder.com/150/800080/FFFFFF?text=Grapes' },
    { id: 5, name: 'تفاح أخضر', price: 530, image: 'https://via.placeholder.com/150/00FF00/000000?text=Green+Apple' },
    { id: 6, name: 'فراولة', price: 840, image: 'https://via.placeholder.com/150/FF69B4/FFFFFF?text=Strawberry' },
    { id: 7, name: 'أناناس', price: 720, image: 'https://via.placeholder.com/150/FFFF00/000000?text=Pineapple' },
    { id: 8, name: 'مانجو', price: 99, image: 'https://via.placeholder.com/150/FFA500/000000?text=Mango' },
    { id: 9, name: 'طماطم', price: 215, image: 'https://via.placeholder.com/150/FF0000/FFFFFF?text=Tomato' },
    { id: 10, name: 'خيار', price: 120, image: 'https://via.placeholder.com/150/00FF00/000000?text=Cucumber' },
    { id: 11, name: 'بطاطس', price: 150, image: 'https://via.placeholder.com/150/F4A460/000000?text=Potato' },
    { id: 12, name: 'بصل', price: 112, image: 'https://via.placeholder.com/150/FFFF00/000000?text=Onion' },
    { id: 13, name: 'جزر', price: 210, image: 'https://via.placeholder.com/150/FFA500/000000?text=Carrot' },
    { id: 14, name: 'فلفل أحمر', price: 315, image: 'https://via.placeholder.com/150/FF0000/FFFFFF?text=Red+Pepper' },
    { id: 15, name: 'خس', price: 123, image: 'https://via.placeholder.com/150/00FF00/FFFFFF?text=Lettuce' },
    { id: 16, name: 'كرنب', price: 232, image: 'https://via.placeholder.com/150/FFFFFF/000000?text=Cabbage' }
];

let cart = JSON.parse(localStorage.getItem('cart')) || [];
let isAdminLoggedIn = localStorage.getItem('adminLoggedIn') === 'true';

// عرض المنتجات
function displayProducts(productsToShow = products) {
    const productsContainer = document.getElementById('products');
    productsContainer.innerHTML = '';
    productsToShow.forEach(product => {
        const productElement = document.createElement('div');
        productElement.className = 'product';
        productElement.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <h3>${product.name}</h3>
            <p class="price">${product.price} ريال عماني</p>
            <div class="quantity-controls">
                <button class="decrease" data-id="${product.id}">-</button>
                <input type="number" value="0" min="0" class="quantity" data-id="${product.id}">
                <button class="increase" data-id="${product.id}">+</button>
            </div>
            <button class="add-to-cart" data-id="${product.id}">أضف إلى العربة</button>
        `;
        productsContainer.appendChild(productElement);
    });
}

// تحديث العربة
function updateCart() {
    const cartItems = document.getElementById('cart-items');
    const cartCount = document.getElementById('cart-count');
    const totalElement = document.getElementById('total');

    cartItems.innerHTML = '';
    let total = 0;
    let count = 0;

    cart.forEach(item => {
        const itemElement = document.createElement('div');
        itemElement.className = 'cart-item';
        itemElement.innerHTML = `
            <span>${item.name}</span>
            <span>${item.quantity} × ${item.price} ريال عماني</span>
            <button class="remove-item" data-id="${item.id}">×</button>
        `;
        cartItems.appendChild(itemElement);
        total += item.quantity * item.price;
        count += item.quantity;
    });

    cartCount.textContent = count;
    totalElement.textContent = total.toFixed(2);
    localStorage.setItem('cart', JSON.stringify(cart));
}

// إضافة إلى العربة
function addToCart(productId, quantity) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({ ...product, quantity });
    }
    updateCart();
}

// إزالة من العربة
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

// البحث
function searchProducts(query) {
    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(query.toLowerCase())
    );
    displayProducts(filteredProducts);
}

// الدفع
function processPayment() {
    alert('تم الدفع بنجاح! شكراً لتسوقكم.');
    cart = [];
    updateCart();
    document.getElementById('payment-modal').style.display = 'none';
}


// تسجيل دخول المسؤول
function adminLogin(username, password) {
    // بيانات تسجيل دخول بسيطة (في التطبيق الحقيقي يجب استخدام قاعدة بيانات آمنة)
    if (username === 'admin' && password === 'admin123') {
        isAdminLoggedIn = true;
        localStorage.setItem('adminLoggedIn', 'true');
        document.getElementById('admin-login-modal').style.display = 'none';
        document.getElementById('admin-login-btn').textContent = 'خروج المسؤول';
        document.getElementById('admin-login-btn').classList.add('logged-in');
        alert('تم تسجيل الدخول بنجاح كمسؤول');
    } else {
        alert('اسم المستخدم أو كلمة المرور غير صحيحة');
    }
}

// تسجيل خروج المسؤول
function adminLogout() {
    isAdminLoggedIn = false;
    localStorage.removeItem('adminLoggedIn');
    document.getElementById('admin-login-btn').textContent = 'دخول المسؤول';
    document.getElementById('admin-login-btn').classList.remove('logged-in');
    alert('تم تسجيل الخروج');
}

// حدث التحميل
document.addEventListener('DOMContentLoaded', () => {
    displayProducts();
    updateCart();

    // تحديث حالة زر المسؤول
    if (isAdminLoggedIn) {
        document.getElementById('admin-login-btn').textContent = 'خروج المسؤول';
        document.getElementById('admin-login-btn').classList.add('logged-in');
    }

    // البحث
    document.getElementById('search').addEventListener('input', (e) => {
        searchProducts(e.target.value);
    });

    // العربة
    document.getElementById('cart-toggle').addEventListener('click', () => {
        document.getElementById('cart').classList.toggle('open');
    });

    // إضافة إلى العربة
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('add-to-cart')) {
            const productId = parseInt(e.target.dataset.id);
            const quantityInput = document.querySelector(`.quantity[data-id="${productId}"]`);
            const quantity = parseInt(quantityInput.value);
            if (quantity > 0) {
                addToCart(productId, quantity);
                quantityInput.value = 0;
            }
        }

        if (e.target.classList.contains('remove-item')) {
            const productId = parseInt(e.target.dataset.id);
            removeFromCart(productId);
        }

        if (e.target.classList.contains('increase')) {
            const productId = parseInt(e.target.dataset.id);
            const quantityInput = document.querySelector(`.quantity[data-id="${productId}"]`);
            quantityInput.value = parseInt(quantityInput.value) + 1;
        }

        if (e.target.classList.contains('decrease')) {
            const productId = parseInt(e.target.dataset.id);
            const quantityInput = document.querySelector(`.quantity[data-id="${productId}"]`);
            const currentValue = parseInt(quantityInput.value);
            if (currentValue > 0) {
                quantityInput.value = currentValue - 1;
            }
        }
    });

    // الدفع
    document.getElementById('checkout-btn').addEventListener('click', () => {
        if (cart.length > 0) {
            document.getElementById('payment-modal').style.display = 'block';
        } else {
            alert('العربة فارغة!');
        }
    });

    document.getElementById('payment-form').addEventListener('submit', (e) => {
        e.preventDefault();
        processPayment();
    });

    // إغلاق النوافذ المنبثقة
    document.querySelectorAll('.close').forEach(closeBtn => {
        closeBtn.addEventListener('click', () => {
            document.getElementById('payment-modal').style.display = 'none';
        });
    });


    // تسجيل دخول المسؤول
    document.getElementById('admin-login-btn').addEventListener('click', () => {
        if (isAdminLoggedIn) {
            adminLogout();
        } else {
            document.getElementById('admin-login-modal').style.display = 'block';
        }
    });

    document.getElementById('admin-login-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('admin-username').value;
        const password = document.getElementById('admin-password').value;
        adminLogin(username, password);
        e.target.reset();
    });

    // إغلاق نافذة تسجيل الدخول
    document.querySelectorAll('.close').forEach(closeBtn => {
        closeBtn.addEventListener('click', () => {
            document.getElementById('admin-login-modal').style.display = 'none';
        });
    });

    // فحص الوصول إلى صفحة الطلبات
    const ordersLink = document.querySelector('a[href="orders.html"]');
    if (ordersLink) {
        ordersLink.addEventListener('click', (e) => {
            if (!isAdminLoggedIn) {
                e.preventDefault();
                document.getElementById('admin-login-modal').style.display = 'block';
            }
        });
    }
});