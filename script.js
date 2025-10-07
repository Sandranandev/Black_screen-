// Simple animations when the page loads
    const swiper = new Swiper('.main-swiper', {
        loop: true,
        autoplay: {
            delay: 4000,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        effect: 'fade',
        speed: 800,
    });



document.addEventListener('DOMContentLoaded', () => {
    const movieCards = document.querySelectorAll('.movie-card');
    
    movieCards.forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = 1;
            card.style.transform = 'translateY(0)';
        }, index * 200); // Delay for animation
    });

    // Search functionality (simple placeholder)
    const searchInput = document.querySelector('input[type="text"]');
    searchInput.addEventListener('input', (event) => {
        console.log("Search:", event.target.value);
    });
});
