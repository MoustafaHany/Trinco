// ================= DARK MODE =================
function toggleDark() {
    document.body.classList.toggle("dark");

    localStorage.setItem(
        "darkMode",
        document.body.classList.contains("dark")
    );
}

// Load dark mode on start
window.addEventListener("load", () => {
    if (localStorage.getItem("darkMode") === "true") {
        document.body.classList.add("dark");
    }
});

// ================= SAVE BOOKING =================
function saveBooking(data) {
    localStorage.setItem("booking", JSON.stringify(data));
}

// ================= DELETE BOOKING =================
function deleteBooking() {
    localStorage.removeItem("booking");
    location.reload();
}