const addBtn = document.getElementById("addBtn");
const newtaskInput = document.getElementById("newTaskInput");
const taskList = document.getElementById("taskList");

const themeselector = document.getElementById("themeSelector");
const increaseFontBtn = document.getElementById("increaseFontBtn");
const decreaseFontBtn = document.getElementById("decreaseFontBtn");
const toggleDarkBtn = document.getElementById("toggleDarkBtn");
const fontselector = document.getElementById("fontSelector");

let currentFontSize = 16; // Default font size in pixels

function addTask() {
    const text = newtaskInput.value.trim();
    if (text === "") return;

    const li = document.createElement("li");
    li.textContent = text;

    const span = document.createElement("span");
    span.textContent = "×";
    span.className = "close";
    span.onclick = () => li.remove();

    li.appendChild(span);
    taskList.appendChild(li);
    newtaskInput.value = "";

    addBtn.addEventListener("click", addTask);
    newtaskInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") addTask();
    });
themeselector.addEventListener("change", () => {
    const val = themeselector.value;
    document.documentElement.style.setProperty("--accent", getAccent(val));
});

increaseFontBtn.addEventListener("click", () => changeFontSize(2));
decreaseFontBtn.addEventListener("click", () => changeFontSize(-2));

function changeFontSize(delta) {
    currentFontSize += delta;
    document.body.style.fontSize = currentFontSize + "px";
}

toggleDarkBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});

fontselector.addEventListener("change", () => {
    document.body.style.fontFamily = fontselector.value;
});

function getAccent(theme) {
    switch (theme) {
        case "lightblue": return "#4aa3d9";
        case "lightgreen": return "#6cc070";
        case "pink": return "#e67db4";
        case "gray": return "#888";
        default: return "#4aa3d9";
    }
}