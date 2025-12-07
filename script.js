document.addEventListener('DOMContentLoaded', () => {
    // Lightbox Logic
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const captionText = document.getElementById('caption');
    const closeBtn = document.getElementsByClassName('close')[0];
    const galleryItems = document.querySelectorAll('.gallery-item img');

    galleryItems.forEach(item => {
        item.addEventListener('click', function () {
            lightbox.style.display = "block";
            lightboxImg.src = this.src;
            // Get the h3 text from the sibling overlay div
            const title = this.nextElementSibling.querySelector('h3').innerText;
            const desc = this.nextElementSibling.querySelector('p').innerText;
            captionText.innerHTML = `<h3>${title}</h3><p>${desc}</p>`;
            document.body.style.overflow = 'hidden'; // Disable scrolling
        });
    });

    // Close lightbox functions
    function closeLightbox() {
        lightbox.style.display = "none";
        document.body.style.overflow = 'auto'; // Enable scrolling
    }

    if (closeBtn) {
        closeBtn.onclick = closeLightbox;
    }

    // Close when clicking outside the image
    lightbox.onclick = function (event) {
        if (event.target === lightbox) {
            closeLightbox();
        }
    }

    // Close with Escape key
    document.addEventListener('keydown', function (event) {
        if (event.key === "Escape") {
            closeLightbox();
        }
    });

    // Scroll Animations
    const reveals = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: Stop observing once revealed if you want it to happen only once
                // observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        threshold: 0.15 // Trigger when 15% of the element is visible
    });

    reveals.forEach(reveal => {
        revealObserver.observe(reveal);
    });

    // Active Nav Link Highlighting
    const sections = document.querySelectorAll('section, footer');
    const navLinks = document.querySelectorAll('nav ul li a');

    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                if (id) {
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${id}`) {
                            link.classList.add('active');
                        }
                    });
                }
            }
        });
    }, {
        root: null,
        threshold: 0.5 // Trigger when 50% of the section is visible
    });

    sections.forEach(section => {
        navObserver.observe(section);
    });
});
