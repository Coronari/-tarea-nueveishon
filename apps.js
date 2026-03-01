const input = document.getElementById("nombreInput");
const parrafo = document.getElementById("parrafo");

input.addEventListener("input", function() {
    parrafo.textContent = input.value;
});
