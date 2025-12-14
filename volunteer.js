document.addEventListener('DOMContentLoaded', function() {
    const popupButtons = document.querySelectorAll('.popup-btn');
    const closeButtons = document.querySelectorAll('.close-btn');
    const popupViews = document.querySelectorAll('.popup-view');

    // Create the overlay element
    const overlay = document.createElement('div');
    overlay.classList.add('overlay');
    document.body.appendChild(overlay);

    // Open popup and show overlay
    popupButtons.forEach((button, index) => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            popupViews[index].classList.add('active');
            overlay.classList.add('active');
        });
    });

    // Close popup and hide overlay
    closeButtons.forEach((button, index) => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            popupViews[index].classList.remove('active');
            overlay.classList.remove('active');
        });
    });

    // Close popup when clicking outside of it (on the overlay)
    overlay.addEventListener('click', () => {
        popupViews.forEach(popup => popup.classList.remove('active'));
        overlay.classList.remove('active');
    });
});