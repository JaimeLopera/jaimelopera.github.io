// Cada servicio: precio y minutos para perro pequeño, mediano y grande
const services = [
    { name: "Bath and brush", note: "Wash, dry and brush-out", small: [28, 60], medium: [36, 75], large: [48, 105] },
    { name: "Bath and full trim", note: "All of the above plus a cut", small: [42, 90], medium: [54, 120], large: [72, 165] },
    { name: "Undercoat removal", note: "For dogs that shed a lot", small: [34, 60], medium: [46, 90], large: [62, 120] },
    { name: "Puppy first visit", note: "Short and calm, under six months", small: [20, 40], medium: [24, 40], large: [28, 45] },
    { name: "Nails and ears", note: "No bath needed", small: [12, 15], medium: [14, 15], large: [16, 20] }
];
const sizes = ["small", "medium", "large"];

const rows = document.getElementById("rows");
const form = document.getElementById("form");
const dog = document.getElementById("dog");
const dogError = document.getElementById("dog-error");
const day = document.getElementById("day");
const hour = document.getElementById("hour");
const sent = document.getElementById("sent");

let size = "medium";
let service = 1;

function formatTime(minutes) {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return [h ? h + " h" : "", m ? m + " min" : ""].filter(Boolean).join(" ");
}

function buildTable() {
    services.forEach((item, i) => {
        const row = document.createElement("tr");
        const head = document.createElement("th");
        const note = document.createElement("span");
        head.scope = "row";
        head.textContent = item.name;
        note.textContent = item.note;
        head.append(note);
        row.append(head);

        sizes.forEach((s) => {
            const cell = document.createElement("td");
            const button = document.createElement("button");
            cell.dataset.col = s;
            button.type = "button";
            button.textContent = "€" + item[s][0];
            button.setAttribute("aria-label", item.name + ", " + s + " dog, " + item[s][0] + " euros");
            button.addEventListener("click", () => {
                service = i;
                size = s;
                draw();
            });
            cell.append(button);
            row.append(cell);
        });
        rows.append(row);
    });
}

function draw() {
    const [price, minutes] = services[service][size];

    document.body.dataset.size = size;
    document.querySelector("input[name='size'][value='" + size + "']").checked = true;
    document.getElementById("size-name").textContent = size;
    document.getElementById("line").textContent = services[service].name + " for a " + size + " dog";
    document.getElementById("total").textContent = "€" + price;
    document.getElementById("time").textContent = "about " + formatTime(minutes);

    [...rows.children].forEach((row, i) => {
        [...row.querySelectorAll("button")].forEach((button, j) => {
            button.setAttribute("aria-pressed", String(i === service && sizes[j] === size));
        });
    });
    document.querySelectorAll("[data-size-pick]").forEach((button) => {
        button.setAttribute("aria-pressed", String(button.dataset.sizePick === size));
    });
    fillHours();
    sent.hidden = true;
}

// Próximos seis días de apertura (domingo y lunes se cierra)
function fillDays() {
    const format = new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long" });
    const date = new Date();
    while (day.options.length < 6) {
        date.setDate(date.getDate() + 1);
        if (date.getDay() > 1) {
            const option = new Option(format.format(date));
            option.dataset.close = date.getDay() === 6 ? 14 : 18;
            day.add(option);
        }
    }
}

// Solo horas en las que da tiempo a terminar antes de cerrar
function fillHours() {
    const before = hour.value;
    const close = Number(day.selectedOptions[0].dataset.close) * 60;
    hour.replaceChildren();
    for (let t = 9 * 60; t + services[service][size][1] <= close; t += 60) {
        hour.add(new Option(t / 60 + ":00"));
    }
    if ([...hour.options].some((option) => option.value === before)) hour.value = before;
}

document.querySelectorAll("input[name='size']").forEach((input) => {
    input.addEventListener("change", () => {
        size = input.value;
        draw();
    });
});

document.querySelectorAll("[data-size-pick]").forEach((button) => {
    button.addEventListener("click", () => {
        size = button.dataset.sizePick;
        draw();
    });
});

day.addEventListener("change", fillHours);

dog.addEventListener("input", () => {
    dogError.hidden = true;
    dog.removeAttribute("aria-invalid");
});

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = dog.value.trim();

    if (!name) {
        dogError.hidden = false;
        dog.setAttribute("aria-invalid", "true");
        dog.setAttribute("aria-describedby", "dog-error");
        dog.focus();
        return;
    }

    // Es una demo: no se envía ni se guarda nada
    sent.textContent = "This is a demo, so nothing was sent. On a real site, " + name + " would be booked for " + day.value + " at " + hour.value + ".";
    sent.hidden = false;
});

fillDays();
buildTable();
draw();
