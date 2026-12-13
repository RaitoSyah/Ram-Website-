document.addEventListener("DOMContentLoaded", () => {
    // 1. Scroll Pop-up Reveal anti-mantul (muncul di 15% layar, hilang kalau benar-benar keluar)
    const revealSections = document.querySelectorAll("main > section:not(.hero)");

    if (revealSections.length > 0) {
        const sectionObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && entry.intersectionRatio >= 0.15) {
                    entry.target.classList.add("is-visible");
                } else if (!entry.isIntersecting) {
                    entry.target.classList.remove("is-visible");
                }
            });
        }, {
            threshold: [0, 0.15]
        });

        revealSections.forEach(section => sectionObserver.observe(section));
    }

    // 2. Emoji Wave saat diklik (khusus kalau ada di halaman)
    const waveEl = document.getElementById("wave-emoji");
    if (waveEl) {
        waveEl.addEventListener("click", () => {
            waveEl.classList.remove("waving");
            void waveEl.offsetWidth;
            waveEl.classList.add("waving");
        });
    }

    // 3. Interactive Strike-through Swap (khusus kalau ada di halaman)
    const swapBox = document.getElementById("strike-swap");
    if (swapBox) {
        const pairs = [
            { old: "Character 2D", current: "Brownies" },
            { old: "Brownies", current: "Raja Belibis 🦆" },
            { old: "Manusia Biasa", current: "Character 2D" }
        ];
        let idx = 0;

        swapBox.addEventListener("click", () => {
            swapBox.classList.add("switching");
            setTimeout(() => {
                idx = (idx + 1) % pairs.length;
                swapBox.querySelector(".old-word").textContent = pairs[idx].old;
                swapBox.querySelector(".new-word").textContent = pairs[idx].current;
                swapBox.classList.remove("switching");
            }, 180);
        });
    }
});
