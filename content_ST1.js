// Function to scroll to the top of the page
function topFunction() {
    document.documentElement.scrollTop = 0; 
}

// Show or hide the button based on scroll position
window.onscroll = function() {
    scrollFunction();
};

function scrollFunction() {
    var myButton = document.getElementById("myBtn");
    if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
        myButton.style.display = "block"; // Show the button
    } else {
        myButton.style.display = "none"; // Hide the button
    }
}