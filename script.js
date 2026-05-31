/**
 * Responsive Mobile Navigation Menu Interaction
 * Aura Workspace Landing Page
 */

document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menu-toggle-btn');
  const navLinks = document.getElementById('nav-links-menu');
  const navItems = document.querySelectorAll('.nav-item, .nav-cta-btn');

  // Toggle mobile navigation visibility
  const toggleMenu = () => {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    
    // Toggle active classes
    menuToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
    
    // Update accessibility attributes
    menuToggle.setAttribute('aria-expanded', !isExpanded);
  };

  // Close navigation menu
  const closeMenu = () => {
    menuToggle.classList.remove('active');
    navLinks.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
  };

  // Click event listener for hamburger button
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', (e) => {
      e.stopPropagation(); // Prevent immediate close trigger from document listener
      toggleMenu();
    });

    // Close the menu when clicking on a link
    navItems.forEach(item => {
      item.addEventListener('click', () => {
        closeMenu();
      });
    });

    // Close the menu when clicking anywhere outside of the header/menu
    document.addEventListener('click', (event) => {
      const clickInsideHeader = menuToggle.contains(event.target) || navLinks.contains(event.target);
      if (!clickInsideHeader && navLinks.classList.contains('active')) {
        closeMenu();
      }
    });

    // Handle ESC key to close active menu
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navLinks.classList.contains('active')) {
        closeMenu();
        menuToggle.focus();
      }
    });
  }
});
