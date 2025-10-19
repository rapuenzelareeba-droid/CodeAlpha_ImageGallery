document.addEventListener('DOMContentLoaded', () => {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = lightbox.querySelector('.lightbox-img');
    const closeBtn = lightbox.querySelector('.close');
    const prevBtn = lightbox.querySelector('.prev');
    const nextBtn = lightbox.querySelector('.next');
    const filterButtons = document.querySelectorAll('.filters button');

    let currentIndex = 0;
    let items = Array.from(galleryItems);

    // Lazy‐load images
    const lazyImages = document.querySelectorAll('.lazy');
    const imgObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.getAttribute('data-src');
                img.onload = () => img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    }, { rootMargin: "0px 0px 200px" });
    lazyImages.forEach(img => imgObserver.observe(img));

    // Filter functionality
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.getAttribute('data-filter');

            items.forEach(item => {
                const cats = item.getAttribute('data-category').split(' ');
                if (filter === 'all' || cats.includes(filter)) {
                    item.style.display = '';
                } else {
                    item.style.display = 'none';
                }
            });

            // Update items list for navigation (only visible ones)
            items = Array.from(document.querySelectorAll('.gallery-item'))
                .filter(i => i.style.display !== 'none');
        });
    });

    // Open lightbox on image click
    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            items = Array.from(document.querySelectorAll('.gallery-item'))
                .filter(i => i.style.display !== 'none');
            currentIndex = items.indexOf(item);
            showLightbox();
        });
    });

    function showLightbox() {
        const img = items[currentIndex].querySelector('img');
        lightboxImg.src = img.src;
        lightbox.classList.add('show');
    }

    function hideLightbox() {
        lightbox.classList.remove('show');
    }

    function showNext() {
        currentIndex = (currentIndex + 1) % items.length;
        showLightbox();
    }

    function showPrev() {
        currentIndex = (currentIndex - 1 + items.length) % items.length;
        showLightbox();
    }

    closeBtn.addEventListener('click', hideLightbox);
    nextBtn.addEventListener('click', showNext);
    prevBtn.addEventListener('click', showPrev);

    // Close lightbox on click outside image
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            hideLightbox();
        }
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (lightbox.classList.contains('show')) {
            if (e.key === 'ArrowRight') {
                showNext();
            } else if (e.key === 'ArrowLeft') {
                showPrev();
            } else if (e.key === 'Escape') {
                hideLightbox();
            }
        }
    });
});
