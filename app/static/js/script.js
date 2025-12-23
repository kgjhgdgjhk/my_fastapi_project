// تفعيل القائمة المتحركة على الهواتف
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }
    
    // إغلاق القائمة عند النقر على رابط
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
    
    // زر جلب بيانات المستخدمين من API
    const fetchUsersBtn = document.getElementById('fetch-users');
    if (fetchUsersBtn) {
        fetchUsersBtn.addEventListener('click', fetchUsersData);
    }
});

// دالة لجلب بيانات المستخدمين من API
async function fetchUsersData() {
    const apiResult = document.getElementById('api-result');
    
    if (!apiResult) return;
    
    try {
        // إظهار رسالة تحميل
        apiResult.innerHTML = '<p><i class="fas fa-spinner fa-spin"></i> جاري جلب البيانات...</p>';
        
        // جلب البيانات من API
        const response = await fetch('/api/users');
        
        if (!response.ok) {
            throw new Error(`خطأ في الشبكة: ${response.status}`);
        }
        
        const data = await response.json();
        
        // عرض البيانات
        let html = '<h3>بيانات المستخدمين من API:</h3>';
        html += `<p>إجمالي المستخدمين: ${data.count}</p>`;
        html += '<ul>';
        
        data.users.forEach(user => {
            html += `<li><strong>${user.name}</strong> - ${user.email} (المعرف: ${user.id})</li>`;
        });
        
        html += '</ul>';
        html += '<p class="success-message">تم جلب البيانات بنجاح!</p>';
        
        apiResult.innerHTML = html;
        
    } catch (error) {
        console.error('Error fetching users:', error);
        apiResult.innerHTML = `<p class="error-message">حدث خطأ أثناء جلب البيانات: ${error.message}</p>`;
    }
}

// تحسين نماذج الاتصال
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.querySelector('.contact-form form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            // يمكنك إضافة تحقق إضافي هنا
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
            
            if (!name || !email || !message) {
                event.preventDefault();
                alert('يرجى ملء جميع الحقول المطلوبة');
                return;
            }
            
            // تحقق من صحة البريد الإلكتروني
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                event.preventDefault();
                alert('يرجى إدخال بريد إلكتروني صالح');
                return;
            }
        });
    }
});