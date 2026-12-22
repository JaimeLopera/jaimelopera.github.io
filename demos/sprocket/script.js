// Presupuesto en vivo: suma los trabajos marcados y calcula el tiempo de taller
const form = document.getElementById("form");
const list = document.getElementById("ticket-list");
const total = document.getElementById("total");
const time = document.getElementById("time");
const day = document.getElementById("day");
const nameField = document.getElementById("name");
const nameError = document.getElementById("name-error");
const sent = document.getElementById("sent");

function picked() {
    return [...form.querySelectorAll("input[name='job']:checked")];
}

function formatTime(minutes) {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return [h ? h + " h" : "", m ? m + " min" : ""].filter(Boolean).join(" ");
}

function drawTicket() {
    const jobs = picked();
    list.replaceChildren(...jobs.map((job) => {
        const row = document.createElement("li");
        const name = document.createElement("span");
        const price = document.createElement("span");
        name.textContent = job.value;
        price.textContent = "€" + job.dataset.price;
        row.append(name, price);
        return row;
    }));

    const money = jobs.reduce((sum, job) => sum + Number(job.dataset.price), 0);
    const minutes = jobs.reduce((sum, job) => sum + Number(job.dataset.min), 0);
    total.textContent = "€" + money;
    time.textContent = jobs.length ? "About " + formatTime(minutes) + " on the stand." : "Tick at least one job from the list.";
    sent.hidden = true;
}

// Próximos seis días de apertura (los domingos se cierra)
function fillDays() {
    const format = new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long" });
    const date = new Date();
    while (day.options.length < 6) {
        date.setDate(date.getDate() + 1);
        if (date.getDay() !== 0) day.add(new Option(format.format(date)));
    }
}

form.addEventListener("change", (e) => {
    if (e.target.name === "job") drawTicket();
});

nameField.addEventListener("input", () => {
    nameError.hidden = true;
    nameField.removeAttribute("aria-invalid");
});

form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!picked().length) {
        form.querySelector("input[name='job']").focus();
        return;
    }

    if (!nameField.value.trim()) {
        nameError.hidden = false;
        nameField.setAttribute("aria-invalid", "true");
        nameField.setAttribute("aria-describedby", "name-error");
        nameField.focus();
        return;
    }

    // Es una demo: no se envía ni se guarda nada
    sent.textContent = "This is a demo, so nothing was sent. On a real site, " + nameField.value.trim() + " would get a confirmation for " + day.value + ".";
    sent.hidden = false;
});

fillDays();
drawTicket();
