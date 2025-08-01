/**
 * This script handles the functionality for the mobile navigation menu.
 * It toggles the 'is-open' class on the sidebar when the menu button is clicked.
 * It also allows closing the sidebar by clicking outside of it on mobile screens.
 */

document.addEventListener('DOMContentLoaded', () => {
    // Get the necessary DOM elements
    const menuBtn = document.getElementById('menu-btn');
    const sidebar = document.getElementById('sidebar');

    // Ensure elements exist before adding listeners
    if (menuBtn && sidebar) {
        // Add a click listener to the menu button
        menuBtn.addEventListener('click', (event) => {
            // Stop the click from bubbling up to the document
            event.stopPropagation();
            // Toggle the 'is-open' class to show/hide the sidebar
            sidebar.classList.toggle('is-open');
        });

        // Add a click listener to the document to close the menu
        document.addEventListener('click', (event) => {
            // Check if the window width is less than 768px (mobile view)
            if (window.innerWidth < 768) {
                // Check if the sidebar is open and the click was outside of it
                const isClickInsideSidebar = sidebar.contains(event.target);
                
                if (sidebar.classList.contains('is-open') && !isClickInsideSidebar) {
                    sidebar.classList.remove('is-open');
                }
            }
        });
    } else {
        console.error("Sidebar or Menu Button not found. Mobile menu will not be functional.");
    }
});
