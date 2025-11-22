// Animate Skill Bars
window.addEventListener("load", () => {
    document.querySelectorAll(".bar").forEach(bar => {
        bar.style.width = bar.dataset.width;
    });
});

// Project cards click
document.querySelectorAll(".project-card").forEach(card => {
    card.onclick = () => window.location.href = card.dataset.link;
});


// Contact Form Validation + localStorage
document.getElementById("contactForm").addEventListener("submit", e => {
    e.preventDefault();

    let inputName = document.getElementById("name").value.trim();
    let inputEmail = document.getElementById("email").value.trim();
    let inputMessage = document.getElementById("message").value.trim();
    let box = document.getElementById("formMessage");

    if(!inputName || !inputEmail || !inputMessage){
        box.textContent = "❌ All fields are required!";
        box.style.color = "red";
        return;
    }

    localStorage.setItem("formName", inputName);
    localStorage.setItem("formEmail", inputEmail);
    localStorage.setItem("formMessage", inputMessage);

    box.textContent = "✔ Message saved! Redirecting...";
    box.style.color = "lightgreen";

    setTimeout(() => {
        window.location.href = "form-details.html";
    }, 800);
});
// MAKE PROJECT CARDS CLICKABLE (STEP 3)
document.querySelectorAll(".project-card").forEach(card => {
    card.addEventListener("click", () => {
        const link = card.dataset.link;
        window.location.href = link;
    });
});

