document.addEventListener('DOMContentLoaded', () => {
    // --- Particle Cursor Effect ---
    function createParticle(x, y) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        document.body.appendChild(particle);

        const size = Math.random() * 10 + 5;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${x}px`;
        particle.style.top = `${y}px`;

        setTimeout(() => {
            particle.remove();
        }, 1000);
    }

    document.addEventListener('mousemove', (e) => {
        createParticle(e.clientX, e.clientY);
    });

    // --- Universal Page Navigation ---
    const pages = ['index.html', 'about.html', 'skills.html', 'projects.html', 'certificates.html', 'contact.html'];
    const currentPage = window.location.pathname.split('/').pop();
    const currentPageIndex = pages.indexOf(currentPage);

    const navBack = document.querySelector('.navigation-buttons .back-button');
    const navForward = document.querySelector('.navigation-buttons .forward-button');

    if (navBack) {
        navBack.addEventListener('click', () => {
            const prevPageIndex = (currentPageIndex - 1 + pages.length) % pages.length;
            window.location.href = pages[prevPageIndex];
        });
    }

    if (navForward) {
        navForward.addEventListener('click', () => {
            const nextPageIndex = (currentPageIndex + 1) % pages.length;
            window.location.href = pages[nextPageIndex];
        });
    }

    // --- Certificates Page Carousel ---
    const carousel = document.querySelector('.carousel-3d');
    if (carousel) { // Check if carousel exists on the page
        const carouselItems = document.querySelectorAll('.carousel-item-3d');
        const modal = document.querySelector('.modal');
        const modalImg = document.querySelector('.modal-img');
        const closeBtn = document.querySelector('.close-btn');
        const downloadBtns = document.querySelectorAll('.download-btn');

        let carouselInterval;
        let currentIndex = 0;
        const totalItems = carouselItems.length;
        const rotationAngle = 360 / totalItems;
        
        // Dynamically calculate the distance to prevent overlap
        // This is a simple formula, you can adjust the multiplier (150) for best visual results
        const translateZValue = Math.round((300 / 2) / Math.tan(Math.PI / totalItems));

        function updateCarousel() {
            const newRotation = -currentIndex * rotationAngle;
            carousel.style.transform = `translateZ(-${translateZValue}px) rotateY(${newRotation}deg)`;
        }

        function startCarouselRotation() {
            stopCarouselRotation(); // Ensure no multiple intervals are running
            carouselInterval = setInterval(() => {
                currentIndex++;
                updateCarousel();
            }, 3000); // Rotate every 3 seconds
        }

        function stopCarouselRotation() {
            clearInterval(carouselInterval);
        }

        carousel.addEventListener('mouseenter', stopCarouselRotation);
        carousel.addEventListener('mouseleave', startCarouselRotation);

    carouselItems.forEach((item, index) => {
        const angle = index * rotationAngle;
        item.style.transform = `rotateY(${angle}deg) translateZ(${translateZValue}px)`;

        // Click on the whole item to rotate
        item.addEventListener('click', (e) => {
            // Prevent clicks on buttons from triggering rotation
            if (e.target.closest('.download-btn')) {
                return;
            }
            currentIndex = index;
            updateCarousel();

            const img = item.querySelector('img');
            // Open modal on image click
            if (img) modal.style.display = 'block';
            modalImg.src = img.src;
        });
    });

    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    downloadBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const pdfPath = btn.getAttribute('data-pdf');
            const link = document.createElement('a');
            link.href = pdfPath;
            link.download = pdfPath.split('/').pop();
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        });
    });

    startCarouselRotation(); // Start automatic rotation
    }

    // Skills page animations
    const skillsTables = document.querySelectorAll('.skills-table');
    if (skillsTables.length > 0) {
        skillsTables.forEach(table => {
            const skillRowsInTable = table.querySelectorAll('tbody tr');
            skillRowsInTable.forEach(skillRow => {
                skillRow.addEventListener('click', () => {
                    // Reset other bars within the same table
                    skillRowsInTable.forEach(otherRow => {
                        if (otherRow !== skillRow) {
                            otherRow.querySelector('.energy-bar').style.width = '0%';
                            const otherPercentageSpan = otherRow.querySelector('.skill-percentage');
                            if (otherPercentageSpan) otherPercentageSpan.textContent = '';
                        }
                    });

                    // Animate the clicked bar
                    const percentageSpan = skillRow.querySelector('.skill-percentage');
                    const clickedBar = skillRow.querySelector('.energy-bar');
                    const level = clickedBar.getAttribute('data-level');
                    // Toggle effect: if it's already full, reset it. Otherwise, fill it.
                    if (clickedBar.style.width === level + '%') {
                        clickedBar.style.width = '0%';
                        if (percentageSpan) percentageSpan.textContent = '';
                    } else {
                        clickedBar.style.width = level + '%';
                        if (percentageSpan) percentageSpan.textContent = level + '%';
                    }
                });
            });
        });
    }

    // --- Project Card 3D Tilt Effect ---
    const projectCards = document.querySelectorAll('.project-card');

    projectCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const cardRect = card.getBoundingClientRect();
            const x = e.clientX - cardRect.left;
            const y = e.clientY - cardRect.top;

            const centerX = cardRect.width / 2;
            const centerY = cardRect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -10; // Max rotation 10deg
            const rotateY = ((x - centerX) / centerX) * 10;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
        });
    });

    // --- Typing Animation for Landing Page ---
    const typingTextElement = document.querySelector('.typing-text');
    if (typingTextElement) {
        const textArray = ["I am JAYENDRA", "A Web Developer", "A Designer"];
        let textArrayIndex = 0;
        let charIndex = 0;

        function type() {
            if (charIndex < textArray[textArrayIndex].length) {
                typingTextElement.textContent += textArray[textArrayIndex].charAt(charIndex);
                charIndex++;
                setTimeout(type, 120);
            } else {
                setTimeout(erase, 2000);
            }
        }

        function erase() {
            if (charIndex > 0) {
                typingTextElement.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
                charIndex--;
                setTimeout(erase, 80);
            } else {
                textArrayIndex++;
                if (textArrayIndex >= textArray.length) textArrayIndex = 0;
                setTimeout(type, 120);
            }
        }

        type();
    }
});
