document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Mobile Menu Toggle ---
    const menuToggle = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            // Toggle icon between bars and times (X)
            const icon = menuToggle.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // --- 2. Shopping Cart Logic (Simulation) ---
    let cartCount = 0;
    const cartBadge = document.getElementById('cart-count');
    const buyButtons = document.querySelectorAll('.card-btn');

    buyButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Prevent default behavior if it's a link
            e.preventDefault();
            
            // Visual feedback on button
            const originalText = this.innerText;
            this.innerText = "Added!";
            this.style.background = "var(--success-green)";
            this.style.color = "white";
            this.style.borderColor = "var(--success-green)";

            // Update Cart Counter
            cartCount++;
            cartBadge.innerText = cartCount;
            
            // Trigger animation on badge
            cartBadge.style.transform = "scale(1.5)";
            setTimeout(() => {
                cartBadge.style.transform = "scale(1)";
            }, 200);

            // Show Toast Notification
            showToast("Item added to cart!");

            // Reset button after 2 seconds
            setTimeout(() => {
                this.innerText = originalText;
                this.style.background = ""; // Reverts to CSS
                this.style.color = "";     // Reverts to CSS
                this.style.borderColor = ""; // Reverts to CSS
            }, 2000);
        });
    });

    // --- 3. Sticky Header Effect on Scroll ---
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- 4. Toast Notification System ---
    function showToast(message) {
        // Check if toast already exists, if not create it
        let toast = document.getElementById('toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'toast';
            document.body.appendChild(toast);
        }

        toast.innerText = message;
        toast.classList.add('show');

        // Hide after 3 seconds
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    // --- 5. Smooth Scroll for Navigation Links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            // Close mobile menu if open
            if(navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                const icon = menuToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }

            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });
});