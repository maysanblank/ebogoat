document.addEventListener('DOMContentLoaded', () => {
    const menuBtn = document.getElementById('menuBtn');
    const mainNav = document.getElementById('mainNav');

    if (menuBtn && mainNav) {
        // Toggling the 'active' class on the navigation menu
        menuBtn.addEventListener('click', () => {
            const isExpanded = menuBtn.getAttribute('aria-expanded') === 'true' || false;
            
            // Toggle menu visibility
            mainNav.classList.toggle('active');
            
            // Toggle ARIA attributes for accessibility
            menuBtn.setAttribute('aria-expanded', !isExpanded);

            // Optional: Change the hamburger icon (e.g., to an X)
            // We can do this with CSS transitions on the icon-bar spans if needed.
        });

        // Close menu if a link is clicked (useful for single-page sites or when navigating)
        mainNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                // Check if the menu is active (i.e., we are on mobile view)
                if (mainNav.classList.contains('active')) {
                    mainNav.classList.remove('active');
                    menuBtn.setAttribute('aria-expanded', 'false');
                }
            });
        });
    }
});