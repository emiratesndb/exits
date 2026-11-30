(function () {
    const saved = localStorage.getItem("eco-theme") || "night";
    document.documentElement.setAttribute("data-theme", saved);

    window.toggleTheme = function () {
        const current = document.documentElement.getAttribute("data-theme") || "night";
        const next = current === "night" ? "day" : "night";
        document.documentElement.setAttribute("data-theme", next);
        localStorage.setItem("eco-theme", next);
        const btn = document.getElementById("theme-toggle");
        if (btn) btn.textContent = next === "night" ? "☀️ Day" : "🌙 Night";
    };

    document.addEventListener("DOMContentLoaded", function () {
        const btn = document.getElementById("theme-toggle");
        if (btn) {
            const current = document.documentElement.getAttribute("data-theme") || "night";
            btn.textContent = current === "night" ? "☀️ Day" : "🌙 Night";
        }
    });
})();
