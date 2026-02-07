document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("contactForm");

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        // Hide form
        form.style.display = "none";

        // Create thank you message
        const thankYou = document.createElement("div");
        thankYou.innerHTML = `
            <h3 class="thank-you-title">Thank You! 💚</h3>
            <p class="thank-you-text">
                Your request has been received.  
                Our team will contact you soon.
            </p>
        `;

        thankYou.className = "thank-you-box";

        document.getElementById("contact").appendChild(thankYou);
    });

});
