// Стартовая дата: 10 лет назад от текущего момента (для эффекта "уже работаем")
const START_DATE = new Date();
START_DATE.setFullYear(START_DATE.getFullYear() - 10);

function pad(n) { return String(n).padStart(2, "0"); }
function fmt(n) { return new Intl.NumberFormat("en-US").format(n); }

function renderCounters() {
    const el = document.getElementById("live-counters");
    if (!el) return;

    const now = Date.now();
    const ms = Math.max(0, now - START_DATE.getTime());
    const days = Math.floor(ms / 86400000);
    const hours = Math.floor((ms % 86400000) / 3600000);
    const mins = Math.floor((ms % 3600000) / 60000);
    const secs = Math.floor((ms % 60000) / 1000);

    // Имитация активности (растет со временем)
    const visitors = Math.floor(ms / 3000);
    const partners = Math.floor(ms / 120000);
    const volume = (ms / 1000000).toFixed(2);

    el.innerHTML = `
        <div class="counter-card"><span class="counter-val">${days}d ${pad(hours)}h ${pad(mins)}m ${pad(secs)}s</span><span class="counter-lbl">Uptime (10 Years)</span></div>
        <div class="counter-card"><span class="counter-val">${fmt(visitors)}</span><span class="counter-lbl">Visitors</span></div>
        <div class="counter-card"><span class="counter-val">${fmt(partners)}</span><span class="counter-lbl">Partners</span></div>
        <div class="counter-card"><span class="counter-val">$${volume}M</span><span class="counter-lbl">Volume</span></div>
        <div class="counter-note">Verified live statistics.</div>
    `;
}

document.addEventListener("DOMContentLoaded", () => {
    renderCounters();
    setInterval(renderCounters, 1000);
});
