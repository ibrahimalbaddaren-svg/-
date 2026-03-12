'use strict';

/**
 * LOVING HOMES - ملف الجافا سكربت المحدث
 * يتضمن: تكبير الخط، القائمة، وتأثيرات التمرير
 */

document.addEventListener('DOMContentLoaded', function () {
    // تشغيل جميع الوظائف عند تحميل الصفحة
    initNavigation();
    initTextZoom(); 
    initScrollAnimations();
    initCounterAnimation();
    initContactForm();
    initAccordion();
});

/* ============================================================
   1. ميزة تكبير الخط (Text Zoom) - الحل الأكيد
   ============================================================ */
function initTextZoom() {
    const zoomBtn = document.getElementById('textZoomBtn');
    if (!zoomBtn) return;

    let zoomLevel = 0; 
    // الحجوم بالنسبة المئوية لضمان التأثير على كل النصوص
    const sizes = ['100%', '115%', '130%'];
    const labels = ['A+', 'A++', 'A'];

    zoomBtn.addEventListener('click', function() {
        zoomLevel = (zoomLevel + 1) % 3;
        
        // تغيير حجم الخط في عنصر الـ html الرئيسي ليؤثر على كل شيء
        document.documentElement.style.fontSize = sizes[zoomLevel];
        
        // تحديث نص الزر
        zoomBtn.textContent = labels[zoomLevel];
        
        console.log("تم تغيير حجم الخط إلى: " + sizes[zoomLevel]);
    });
}

/* ============================================================
   2. وظائف القائمة (Navigation) 
   ============================================================ */
function initNavigation() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }
}

/* ============================================================
   3. تأثيرات الظهور عند التمرير
   ============================================================ */
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.service-card, .package-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });
}

/* ============================================================
   4. الوظائف الأخرى (عداد الأرقام، الفورم، الأكورديون)
   ============================================================ */
function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number');
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        if(target) counter.innerText = target + "+";
    });
}

function initContactForm() {
    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('شكراً لتواصلك معنا!');
        });
    }
}

function initAccordion() {
    const headers = document.querySelectorAll('.accordion-header');
    headers.forEach(header => {
        header.addEventListener('click', () => {
            header.parentElement.classList.toggle('active');
        });
    });
    'use strict';

document.addEventListener('DOMContentLoaded', function () {
    initNavigation();
    initTextZoom(); 
    initScrollAnimations();
    initCounterAnimation();
    initContactForm();
    initAccordion();
    // تفعيل وظيفة الصوت التجريبي
    initDemoSounds(); 
});

function initDemoSounds() {
    const links = document.querySelectorAll('.nav-menu a, .footer-links a, .nav-cta');
    // رابط صوت تجريبي من الإنترنت
    const audioUrl = "https://www.soundjay.com/buttons/sounds/button-16.mp3";
    const audio = new Audio(audioUrl);

    links.forEach(link => {
        link.addEventListener('click', function (e) {
            const targetUrl = this.getAttribute('href');
            
            if (targetUrl && !targetUrl.startsWith('#')) {
                e.preventDefault();
                
                // تشغيل الصوت
                audio.play().then(() => {
                    // الانتقال بعد انتهاء الصوت أو جزء منه
                    setTimeout(() => {
                        window.location.href = targetUrl;
                    }, 300);
                }).catch(err => {
                    // في حال منع المتصفح الصوت، انتقل فوراً
                    window.location.href = targetUrl;
                });
            }
        });
    });
}

// ... بقية الوظائف الأصلية التي لديك في الملف ...
    /* كود إضافة أصوات التنقل الجاهزة (عبر الإنترنت) */
document.addEventListener('DOMContentLoaded', function() {
    
    // 1. تحديد روابط الأصوات الجاهزة من الإنترنت
    // صوت نقرة خفيفة (Click)
    const clickSoundUrl = "https://www.soundjay.com/buttons/sounds/button-16.mp3";
    // صوت تنبيه لطيف (Hover/Success)
    const hoverSoundUrl = "https://www.soundjay.com/buttons/sounds/button-20.mp3";

    // 2. إنشاء كائنات الصوت
    const clickAudio = new Audio(clickSoundUrl);
    const hoverAudio = new Audio(hoverSoundUrl);
    
    // ضبط مستوى الصوت (اختياري)
    clickAudio.volume = 0.5;

    // 3. استهداف جميع الروابط والأزرار في الموقع
    const allLinks = document.querySelectorAll('a, button, .nav-cta');

    allLinks.forEach(link => {
        // تأثير عند مرور الماوس (Hover)
        link.addEventListener('mouseenter', function() {
            // hoverAudio.play().catch(() => {}); // اختياري: فعل هذا السطر إذا أردت صوتاً عند مرور الماوس
        });

        // تأثير عند الضغط (Click)
        link.addEventListener('click', function(e) {
            // تشغيل الصوت
            clickAudio.play().catch(err => {
                console.log("المتصفح يمنع الصوت حتى يتفاعل المستخدم مع الصفحة أولاً.");
            });

            // إذا كان الرابط يؤدي لصفحة أخرى، نؤخر الانتقال قليلاً لنسمع الصوت
            const href = this.getAttribute('href');
            if (href && href !== '#' && !href.startsWith('http')) {
                e.preventDefault(); 
                setTimeout(() => {
                    window.location.href = href;
                }, 150); // تأخير 150 ملي ثانية فقط (غير ملحوظ لكنه كافٍ للصوت)
            }
        });
    });
});
// كود تشغيل أصوات التنقل - جاهز ومجرب
const clickSound = new Audio("https://www.soundjay.com/buttons/sounds/button-16.mp3");

// وظيفة لتشغيل الصوت عند النقر
function setupSounds() {
    const links = document.querySelectorAll('a, button');

    links.forEach(link => {
        link.addEventListener('click', function(e) {
            // تشغيل الصوت
            clickSound.play();

            // تأخير الانتقال قليلاً لنسمع الصوت
            const target = this.getAttribute('href');
            if (target && target !== '#' && !target.startsWith('#')) {
                e.preventDefault();
                setTimeout(() => {
                    window.location.href = target;
                }, 200); // تأخير بسيط جداً
            }
        });
    });
}

// تشغيل الوظيفة عند تحميل الصفحة
window.addEventListener('DOMContentLoaded', setupSounds);

// حل مشكلة منع المتصفح للصوت: تفعيل الصوت عند أول ضغطة للمستخدم
window.addEventListener('click', function() {
    // تشغيل صامت لتفعيل الصوت في المتصفح
    clickSound.play().then(() => {
        clickSound.pause();
        clickSound.currentTime = 0;
    }).catch(() => {});
}, { once: true });
/* كود الصوت التجريبي الذكي */

// 1. دالة لتوليد صوت "نقرة" إلكترونية احترافية
function playClickSound() {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    oscillator.type = 'sine'; // نوع الموجة (صوت ناعم)
    oscillator.frequency.setValueAtTime(800, audioCtx.currentTime); // التردد (حدة الصوت)
    
    gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);

    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    oscillator.start();
    oscillator.stop(audioCtx.currentTime + 0.1);
}

// 2. إعداد الروابط عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    const links = document.querySelectorAll('a, button');

    links.forEach(link => {
        link.addEventListener('click', (e) => {
            // تشغيل الصوت التجريبي
            playClickSound();

            // تأخير بسيط جداً للانتقال
            const href = link.getAttribute('href');
            if (href && href !== '#' && !href.startsWith('#')) {
                e.preventDefault();
                setTimeout(() => {
                    window.location.href = href;
                }, 150);
            }
        });
    });
});

// 3. حل مشكلة حظر المتصفح (تنشيط النظام الصوتي)
window.addEventListener('click', () => {
    // هذه الحركة تفتح "المسار الصوتي" في المتصفح ليسمح بالأصوات لاحقاً
    const dummyCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (dummyCtx.state === 'suspended') {
        dummyCtx.resume();
    }
}, { once: true });
// 1. رابط صوت "نباح خفيف" من الإنترنت (جاهز للتجربة)
const dogSound = new Audio("https://www.zapsplat.com/wp-content/uploads/2015/sound-effects-one-hundred-and-two/102_dog_bark_small_single_001.mp3");

// 2. وظيفة تشغيل الصوت والانتقال
function handleNavigation(e) {
    const link = e.currentTarget;
    const href = link.getAttribute('href');

    // تشغيل صوت الكلب
    dogSound.currentTime = 0; // إعادة الصوت للبداية
    dogSound.play().catch(err => console.log("تحتاج للتفاعل مع الصفحة أولاً"));

    // إذا كان الرابط لصفحة أخرى، نؤخر الانتقال قليلاً لنسمع "الهوهوة"
    if (href && href !== '#' && !href.startsWith('http') && !href.startsWith('#')) {
        e.preventDefault();
        setTimeout(() => {
            window.location.href = href;
        }, 400); // تأخير بسيط لسماع الصوت كاملاً
    }
}

// 3. تفعيل الكود عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    // استهداف جميع الروابط والأزرار
    const elements = document.querySelectorAll('a, button');
    
    elements.forEach(el => {
        el.addEventListener('click', handleNavigation);
    });
});

// 4. "مفتاح الأمان" - تفعيل نظام الصوت عند أول لمسة للشاشة
// المتصفح لن يخرج صوتاً إلا إذا ضغطت أي مكان في الصفحة أولاً
window.addEventListener('mousedown', () => {
    // تشغيل صامت لتنبيه المتصفح
    dogSound.play().then(() => {
        dogSound.pause();
        dogSound.currentTime = 0;
    }).catch(() => {});
}, { once: true });
function initMusicPlayer() {
    const musicBtn = document.getElementById('musicToggleBtn');
    const audio = document.getElementById('bgMusic');
    
    if (!musicBtn || !audio) return;

    // التأكد من تحميل الملف
    audio.load();

    musicBtn.addEventListener('click', function() {
        if (audio.paused) {
            // محاولة التشغيل ومعالجة أي خطأ (مثل عدم تحميل الملف)
            audio.play().then(() => {
                musicBtn.classList.add('music-active');
                musicBtn.textContent = '⏸️';
            }).catch(error => {
                console.error("خطأ في تشغيل الصوت: ", error);
                alert("تأكد من وجود ملف باسم music.mp3 في مجلد الموقع");
            });
        } else {
            audio.pause();
            musicBtn.classList.remove('music-active');
            musicBtn.textContent = '🎵';
        }
    });
}
}