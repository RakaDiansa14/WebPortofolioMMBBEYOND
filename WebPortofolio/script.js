document.addEventListener("DOMContentLoaded", function() {
    const observerOptions = {
        threshold: 0.1 // Animasi jalan saat 10% elemen terlihat
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                // Jika ingin animasi hanya sekali saja, gunakan:
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Ambil semua elemen dengan class reveal
    const revealElements = document.querySelectorAll(".reveal");
    revealElements.forEach((el) => observer.observe(el));
});

// Memasukkan script ini sebelum penutup </body>
// Pastikan link cdn swiper-bundle.min.js sudah terpasang

const swiper = new Swiper('.member-swiper', {
    loop: true,               // Kembali ke awal setelah slide terakhir
    grabCursor: true,         // Kursor jadi bentuk tangan (bisa di-drag di PC)
    spaceBetween: 30,         // Jarak antar slide
    centeredSlides: true,     
    
    // Autoplay (Opsional, matikan jika tidak mau gerak sendiri)
    autoplay: {
        delay: 5000,
        disableOnInteraction: false,
    },

    // Navigasi Panah
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },

    // Titik-titik di bawah
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },

    // Efek transisi (bisa diganti 'fade', 'cube', atau 'coverflow')
    effect: 'slide', 
});