// نظام الدرجات الجديد - نفس الموقع الي شاركته
const gradeMap = { 
    'P': 60,   // نجاح
    'M': 80,   // جيد  
    'D': 100   // ممتاز
};

// دالة لجلب القيم من الحقول
function getVal(id) {
    const input = document.getElementById(id);
    if (!input) {
        console.error('Input not found:', id);
        return null;
    }
    
    let v = input.value.trim().toUpperCase();
    console.log('Input value for', id, ':', v);
    
    // إذا كان الحرف P, M, D
    if (gradeMap[v] !== undefined) {
        return gradeMap[v];
    }
    
    // إذا كان رقم
    let num = parseFloat(v);
    if (!isNaN(num) && num >= 0 && num <= 100) {
        return num;
    }
    
    return null;
}

// دالة لحساب المتوسط
function avg(list) {
    let vals = list.map(id => getVal(id));
    console.log('Values:', vals);
    
    if (vals.some(v => v === null)) {
        console.log('Some values are null');
        return null;
    }
    
    let average = vals.reduce((a, b) => a + b, 0) / vals.length;
    console.log('Average:', average);
    return average;
}

// دالة حساب السنة الأولى
function calculateFirst() {
    console.log('Calculating first year...');
    const first = avg(["f1", "f2", "f3", "f4", "f5"]);
    const output = document.getElementById("outputFirst");
    
    if (!output) {
        console.error('Output element not found');
        return;
    }
    
    if (first === null) {
        output.innerHTML = "⚠️ تأكد من إدخال جميع الدرجات بشكل صحيح";
        output.classList.remove("highlight");
        return;
    }
    
    const resFirst = (first / 100) * 35;
    output.innerHTML = `معدل السنة الأولى: <span style="color: #4d7fe3;">${resFirst.toFixed(2)}</span> / 35`;
    output.classList.add("highlight");
    console.log('First year result:', resFirst);
}

// دالة حساب السنة الثانية
function calculateSecond() {
    console.log('Calculating second year...');
    const second = avg(["s1", "s2", "s3", "s4"]);
    const output = document.getElementById("outputSecond");
    
    if (!output) {
        console.error('Output element not found');
        return;
    }
    
    if (second === null) {
        output.innerHTML = "⚠️ تأكد من إدخال جميع الدرجات بشكل صحيح";
        output.classList.remove("highlight");
        return;
    }
    
    const resSecond = (second / 100) * 35;
    output.innerHTML = `معدل السنة الثانية: <span style="color: #4d7fe3;">${resSecond.toFixed(2)}</span> / 35`;
    output.classList.add("highlight");
    console.log('Second year result:', resSecond);
}

// دالة حساب المواد المشتركة
function calculateCommon() {
    console.log('Calculating common materials...');
    const common = avg(["c1", "c2", "c3", "c4"]);
    const output = document.getElementById("outputCommon");
    
    if (!output) {
        console.error('Output element not found');
        return;
    }
    
    if (common === null) {
        output.innerHTML = "⚠️ تأكد من إدخال جميع الدرجات بشكل صحيح";
        output.classList.remove("highlight");
        return;
    }
    
    const resCommon = (common / 100) * 30;
    output.innerHTML = `معدل المواد المشتركة: <span style="color: #4d7fe3;">${resCommon.toFixed(2)}</span> / 30`;
    output.classList.add("highlight");
    console.log('Common materials result:', resCommon);
}

// دالة حساب المعدل النهائي
function calculateTotal() {
    console.log('Calculating total average...');
    const first = avg(["f1", "f2", "f3", "f4", "f5"]);
    const second = avg(["s1", "s2", "s3", "s4"]);
    const common = avg(["c1", "c2", "c3", "c4"]);
    
    const output = document.getElementById("outputTotal");
    
    if (!output) {
        console.error('Output element not found');
        return;
    }
    
    if (first === null || second === null || common === null) {
        output.innerHTML = "⚠️ تأكد من إدخال جميع الدرجات في جميع الأقسام";
        output.classList.remove("highlight");
        return;
    }
    
    // حساب المعدل النهائي
    const totalScore = (first * 0.35) + (second * 0.35) + (common * 0.30);
    
    // تحديد التقدير
    let grade;
    if (totalScore >= 85) grade = "ممتاز 🎉";
    else if (totalScore >= 75) grade = "جيد جداً ✨";
    else if (totalScore >= 65) grade = "جيد 👍";
    else if (totalScore >= 50) grade = "مقبول ✅";
    else grade = "راسب ❌";
    
    output.innerHTML = `
        <div style="text-align: center;">
        <div style="font-size: 2rem; color: #4d7fe3; margin-bottom: 10px;">${totalScore.toFixed(2)}%</div>
        <div style="font-size: 1.2rem; color: #ff6b35; margin-bottom: 10px;">${grade}</div>
        <div style="font-size: 0.9rem; color: #ccc;">
            المعدل النهائي: ${totalScore.toFixed(2)} / 100
        </div>
        </div>
    `;
    output.classList.add("highlight");
    console.log('Total average:', totalScore);
}

// باقي الكود...
const quotes = [
    "🌟 النجاح يبدأ بخطوة صغيرة! استمر في السعي نحو التميز! 🚀",
    "💡 العلم هو أقوى سلاح يمكنك استخدامه لتغيير العالم! 📚",
    "🔥 لا تستسلم، فالفشل مجرد فرصة للبداية من جديد! 💪"
];

let quoteIndex = 0;
const newsBar = document.querySelector('.news-bar span');

if (newsBar) {
    setInterval(() => {
        quoteIndex = (quoteIndex + 1) % quotes.length;
        newsBar.style.opacity = 0;
        
        setTimeout(() => {
            newsBar.textContent = quotes[quoteIndex];
            newsBar.style.opacity = 1;
        }, 500);
    }, 5000);
}

document.addEventListener('DOMContentLoaded', function() {
    console.log('Page loaded successfully!');
    
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.2}s`;
    });
    
    const inputs = document.querySelectorAll('.form-control');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.classList.remove('focused');
            // إضافة Event Listeners بدل الـ onClick
document.addEventListener('DOMContentLoaded', function() {
    console.log('Page loaded successfully!');
    
    // إضافة الـ Event Listeners للأزرار
    const calculateFirstBtn = document.getElementById('calculateFirstBtn');
    const calculateSecondBtn = document.getElementById('calculateSecondBtn');
    const calculateCommonBtn = document.getElementById('calculateCommonBtn');
    const calculateTotalBtn = document.getElementById('calculateTotalBtn');
    
    if (calculateFirstBtn) {
        calculateFirstBtn.addEventListener('click', calculateFirst);
    }
    
    if (calculateSecondBtn) {
        calculateSecondBtn.addEventListener('click', calculateSecond);
    }
    
    if (calculateCommonBtn) {
        calculateCommonBtn.addEventListener('click', calculateCommon);
    }
    
    if (calculateTotalBtn) {
        calculateTotalBtn.addEventListener('click', calculateTotal);
    }
    
    // باقي الكود...
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.2}s`;
    });
    
    const inputs = document.querySelectorAll('.form-control');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.classList.remove('focused');
        });
    });
});
        });
    });
});
