// Move event listeners outside DOMContentLoaded
const hamburgerMenu = document.querySelector('.Hamburger-menu');
const mobileNav = document.querySelector('.mobile-nav');
const mobileNavOverlay = document.querySelector('.mobile-nav-overlay');
const mobileNavClose = document.querySelector('.mobile-nav-close');

function closeMobileNav() {
    hamburgerMenu.classList.remove('active');
    mobileNav.classList.remove('active');
    mobileNavOverlay.classList.remove('active');
    document.querySelectorAll('.mobile-nav .dropdown').forEach(dropdown => {
        dropdown.classList.remove('active');
    });
}

// Add touch events for mobile devices
if (hamburgerMenu) {
    hamburgerMenu.addEventListener('click', () => {
        hamburgerMenu.classList.toggle('active');
        mobileNav.classList.toggle('active');
        mobileNavOverlay.classList.toggle('active');
    });
}

if (mobileNavClose) {
    mobileNavClose.addEventListener('click', closeMobileNav);
    mobileNavClose.addEventListener('touchend', closeMobileNav); // Add touch support
}

if (mobileNavOverlay) {
    mobileNavOverlay.addEventListener('click', closeMobileNav);
    mobileNavOverlay.addEventListener('touchend', closeMobileNav); // Add touch support
}

// Mobile Dropdown Toggle
const mobileDropdowns = document.querySelectorAll('.mobile-nav .dropdown .dropbtn');
mobileDropdowns.forEach(button => {
    button.addEventListener('click', (e) => {
        const dropdown = e.target.closest('.dropdown');
        // Close other dropdowns
        document.querySelectorAll('.mobile-nav .dropdown').forEach(otherDropdown => {
            if (otherDropdown !== dropdown) {
                otherDropdown.classList.remove('active');
            }
        });
        // Toggle the clicked dropdown
        dropdown.classList.toggle('active');
    });
});

// Search Form Toggle
const searchContainer = document.querySelector('.search-container');
const searchForm = document.querySelector('.search-form');
const searchButton = document.querySelector('.search-button');
const searchInput = document.querySelector('.search-input');

if (searchButton) {
    searchButton.addEventListener('click', (e) => {
        e.preventDefault();
        searchForm.classList.toggle('active');
        if (searchForm.classList.contains('active')) {
            searchInput.focus();
        }
    });
}

document.addEventListener('click', (e) => {
    if (searchContainer && searchForm && !searchContainer.contains(e.target) && searchForm.classList.contains('active')) {
        searchForm.classList.remove('active');
    }
});

if (searchContainer) {
    searchContainer.addEventListener('click', (e) => {
        e.stopPropagation();
    });
}