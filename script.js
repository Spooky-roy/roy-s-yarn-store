
// رسالة الترحيب عند الضغط على الزر
function showWelcomeMessage() {
    createToast(" أهلاً بك في عالم كاربو كروشيه السحري!");
}

// دالة لإنشاء إشعار تفاعلي (Toast)
function createToast(message) {
    const container = document.getElementById('toast-container');

    // تكوين العنصر
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;

    // إضافته للصفحة
    container.appendChild(toast);

    // إظهار الإشعار بحركة بسيطة
    setTimeout(() => {
        toast.classList.add('show');
    }, 10);

    // إخفاء الإشعار بعد 3 ثواني
    setTimeout(() => {
        toast.classList.remove('show');

        // مسح العنصر بالكامل بعد الكود
        setTimeout(() => {
            toast.remove();
        }, 400); 
    }, 3000);
}

// تشغيل رسالة تلقائية عند فتح الموقع
window.onload = function() {
    setTimeout(() => {
        createToast(" مرحباً! استمتع بتجربة التصفح");
    }, 800);
    console.log("الصفحة جاهزة");
};