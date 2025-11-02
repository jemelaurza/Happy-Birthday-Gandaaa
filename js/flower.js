document.addEventListener("DOMContentLoaded", () => {

    // Remove container class
    document.body.classList.remove("container");

    // Play birthday music on first click
    const audio = document.getElementById("birthdayMusic");
    document.addEventListener("click", () => {
        if (audio && audio.paused) audio.play().catch(e => console.log(e));
    }, { once: true });

    const heartsContainer = document.querySelector(".hearts");
    const flowers = document.querySelectorAll(".flower");
    if (!flowers.length || !heartsContainer) return;

    function createFloatingElements() {
        const flower = flowers[Math.floor(Math.random() * flowers.length)];
        const flowerRect = flower.getBoundingClientRect();
        const whiteCircle = flower.querySelector(".flower__white-circle");
        const style = whiteCircle ? window.getComputedStyle(whiteCircle) : null;
        const heartColor = style ? style.backgroundColor : "white";

        if (flowerRect.width === 0 || flowerRect.height === 0) return;

        const x = flowerRect.left + Math.random() * flowerRect.width;
        const y = flowerRect.top + Math.random() * flowerRect.height;

        // Heart
        const heart = document.createElement("div");
        heart.classList.add("heart");
        heart.style.backgroundColor = heartColor;
        heart.style.left = x + "px";
        heart.style.top = y + "px";
        heart.style.setProperty("--x-move", (Math.random() * 80 - 40) + "px");
        heart.style.animationDuration = (3 + Math.random() * 2) + "s";
        heartsContainer.appendChild(heart);
        setTimeout(() => heart.remove(), 5000);

        // Sparkle
        const sparkle = document.createElement("div");
        sparkle.classList.add("sparkle");
        sparkle.style.left = x + "px";
        sparkle.style.top = y + "px";
        sparkle.style.setProperty("--x-move", (Math.random() * 40 - 20) + "px");
        sparkle.style.animationDuration = (2 + Math.random() * 2) + "s";
        heartsContainer.appendChild(sparkle);
        setTimeout(() => sparkle.remove(), 4000);

        // Petal
        const petal = document.createElement("div");
        petal.classList.add("petal");
        petal.style.left = x + "px";
        petal.style.top = y + "px";
        petal.style.setProperty("--x-move", (Math.random() * 60 - 30) + "px");
        petal.style.animationDuration = (4 + Math.random() * 3) + "s";
        heartsContainer.appendChild(petal);
        setTimeout(() => petal.remove(), 6000);
    }

    // Run continuously
    setInterval(createFloatingElements, 300);
});
