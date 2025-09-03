// فحص تسجيل الدخول للمسؤول
function checkAdminAccess() {
    const isAdminLoggedIn = localStorage.getItem('adminLoggedIn') === 'true';
    const loginSection = document.getElementById('admin-login-section');
    const ordersSection = document.getElementById('orders-section');

    if (isAdminLoggedIn) {
        loginSection.style.display = 'none';
        ordersSection.style.display = 'block';
        displayOrders();
    } else {
        loginSection.style.display = 'flex';
        ordersSection.style.display = 'none';
    }
}

// تسجيل دخول المسؤول في صفحة الطلبات
function adminLoginFromOrders(username, password) {
    if (username === 'admin' && password === 'admin123') {
        localStorage.setItem('adminLoggedIn', 'true');
        checkAdminAccess();
        alert('تم تسجيل الدخول بنجاح كمسؤول');
    } else {
        alert('اسم المستخدم أو كلمة المرور غير صحيحة');
    }
}

// عرض الطلبات السابقة
function displayOrders() {
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    const ordersList = document.getElementById('orders-list');

    if (orders.length === 0) {
        ordersList.innerHTML = '<p>لا توجد طلبات سابقة.</p>';
        return;
    }

    ordersList.innerHTML = '';

    orders.reverse().forEach(order => {
        const orderElement = document.createElement('div');
        orderElement.className = 'order-card';
        orderElement.innerHTML = `
            <div class="order-header">
                <h3>طلب رقم: ${order.id}</h3>
                <p class="order-date">التاريخ: ${order.date}</p>
                <div class="admin-actions">
                    <button class="print-order-btn" data-order-id="${order.id}" title="طباعة الفاتورة">
                        <span class="icon">🖨️</span>
                        <span class="text">طباعة</span>
                    </button>
                    <button class="delete-order-btn" data-order-id="${order.id}" title="حذف الطلب">
                        <span class="icon">🗑️</span>
                        <span class="text">حذف</span>
                    </button>
                </div>
            </div>
            <div class="order-items">
                ${order.items.map(item => `
                    <div class="order-item">
                        <span>${item.name}</span>
                        <span>${item.quantity} × ${item.price} ريال عماني</span>
                        <span>${(item.quantity * item.price).toFixed(2)} ريال عماني</span>
                    </div>
                `).join('')}
            </div>
            <div class="order-total">
                <p><strong>الإجمالي: ${order.total.toFixed(2)} ريال عماني</strong></p>
                <p>طريقة الدفع: ${order.paymentMethod}</p>
            </div>
        `;
        ordersList.appendChild(orderElement);
    });

    // إضافة معالجات الأحداث للأزرار
    document.querySelectorAll('.print-order-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const orderId = parseInt(e.target.closest('button').dataset.orderId);
            printOrder(orderId);
        });
    });

    document.querySelectorAll('.delete-order-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const orderId = parseInt(e.target.closest('button').dataset.orderId);
            deleteOrder(orderId);
        });
    });
}

// طباعة الطلب
function printOrder(orderId) {
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    const order = orders.find(o => o.id === orderId);

    if (!order) {
        alert('الطلب غير موجود');
        return;
    }

    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <html>
        <head>
            <title>فاتورة الطلب رقم ${order.id}</title>
            <style>
                body { font-family: Arial, sans-serif; direction: rtl; margin: 20px; }
                .header { text-align: center; border-bottom: 2px solid #000; padding-bottom: 10px; margin-bottom: 20px; }
                .order-info { margin-bottom: 20px; }
                .items { border-collapse: collapse; width: 100%; margin-bottom: 20px; }
                .items th, .items td { border: 1px solid #000; padding: 8px; text-align: right; }
                .total { text-align: left; font-weight: bold; font-size: 18px; }
                @media print { body { margin: 0; } }
            </style>
        </head>
        <body>
            <div class="header">
                <h1>متجر الخضروات والفواكه</h1>
                <h2>فاتورة الطلب رقم ${order.id}</h2>
            </div>
            <div class="order-info">
                <p><strong>التاريخ:</strong> ${order.date}</p>
                <p><strong>طريقة الدفع:</strong> ${order.paymentMethod}</p>
            </div>
            <table class="items">
                <thead>
                    <tr>
                        <th>المنتج</th>
                        <th>الكمية</th>
                        <th>السعر</th>
                        <th>المجموع</th>
                    </tr>
                </thead>
                <tbody>
                    ${order.items.map(item => `
                        <tr>
                            <td>${item.name}</td>
                            <td>${item.quantity}</td>
                            <td>${item.price} ريال عماني</td>
                            <td>${(item.quantity * item.price).toFixed(2)} ريال عماني</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
            <div class="total">
                <p>الإجمالي: ${order.total.toFixed(2)} ريال عماني</p>
            </div>
        </body>
        </html>
    `);
    printWindow.document.close();
    printWindow.print();
}

// حذف الطلب
function deleteOrder(orderId) {
    if (confirm('هل أنت متأكد من حذف هذا الطلب؟')) {
        let orders = JSON.parse(localStorage.getItem('orders')) || [];
        orders = orders.filter(order => order.id !== orderId);
        localStorage.setItem('orders', JSON.stringify(orders));
        displayOrders();
        alert('تم حذف الطلب بنجاح');
    }
}

// تحديث الطلبات
function refreshOrders() {
    displayOrders();
}

// تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    checkAdminAccess();

    // إضافة حدث التحديث
    const refreshBtn = document.getElementById('refresh-orders');
    if (refreshBtn) {
        refreshBtn.addEventListener('click', refreshOrders);
    }

    // معالجة نموذج تسجيل الدخول
    const loginForm = document.getElementById('orders-admin-login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const username = document.getElementById('orders-admin-username').value;
            const password = document.getElementById('orders-admin-password').value;
            adminLoginFromOrders(username, password);
            e.target.reset();
        });
    }
});