document.addEventListener("DOMContentLoaded", function () {
    
    const logo = document.querySelector(".logo");
    const splash = document.querySelector(".splash");
    const content = document.querySelector(".content");

    // Initially hide content (mission & group members)
    content.style.display = "none";

    setTimeout(() => {
        // Hide only the logo after 2 seconds
        logo.style.display = "none";

        // Show mission & group members while keeping splash video
        content.style.display = "block";

        

    }, 2000);
});
