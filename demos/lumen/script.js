// El informe cambia entre semana y mes. Los totales salen de sumar las barras.
const views = {
    week: {
        range: "Week 49, 30 November to 6 December",
        tickets: 214,
        bars: [["Mon", 392], ["Tue", 418], ["Wed", 455], ["Thu", 487], ["Fri", 641], ["Sat", 1089], ["Sun", 0]]
    },
    month: {
        range: "November 2026",
        tickets: 861,
        bars: [["1 to 7", 2905], ["8 to 14", 3120], ["15 to 21", 3344], ["22 to 30", 4218]]
    }
};

const barsBox = document.getElementById("bars");
const buttons = document.querySelectorAll("[data-view]");
const euros = (n, decimals = 0) => "€" + n.toLocaleString("en-GB", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

function show(name) {
    const view = views[name];
    const values = view.bars.map((bar) => bar[1]);
    const total = values.reduce((a, b) => a + b, 0);
    const best = Math.max(...values);

    document.getElementById("range").textContent = view.range;
    document.getElementById("sales").textContent = euros(total);
    document.getElementById("tickets").textContent = view.tickets;
    document.getElementById("average").textContent = euros(total / view.tickets, 2);

    barsBox.replaceChildren(...view.bars.map(([label, value]) => {
        const bar = document.createElement("div");
        const fill = document.createElement("i");
        bar.className = value === best ? "bar best" : "bar";
        fill.style.setProperty("--h", (value / best * 82) + "%");
        bar.append(fill, label);
        return bar;
    }));
    barsBox.setAttribute("aria-label", "Sales: " + view.bars.map(([l, v]) => l + " " + euros(v)).join(", "));

    buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.view === name)));
}

buttons.forEach((b) => b.addEventListener("click", () => show(b.dataset.view)));
show("week");
