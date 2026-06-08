let notes = [];

const noteInput = document.getElementById("noteInput");
const saveBtn = document.getElementById("saveBtn");
const notesContainer = document.getElementById("notesContainer");
const searchInput = document.getElementById("searchInput");
const themeBtn = document.getElementById("themeBtn");

function displayNote(noteText, index) {

    const newNote = document.createElement("div");

    const noteTextElement = document.createElement("p");
    noteTextElement.textContent = noteText;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", function () {

        notes.splice(index, 1);

        localStorage.setItem("notes", JSON.stringify(notes));

        newNote.remove();

    });

    newNote.appendChild(noteTextElement);
    newNote.appendChild(deleteBtn);

    notesContainer.appendChild(newNote);
}

saveBtn.addEventListener("click", function () {

    const noteText = noteInput.value;

    if (noteText.trim() === "") {
        return;
    }

    notes.push(noteText);

    localStorage.setItem("notes", JSON.stringify(notes));

    displayNote(noteText, notes.length - 1);

    noteInput.value = "";

});

const savedNotes = localStorage.getItem("notes");

if (savedNotes) {

    notes = JSON.parse(savedNotes);

    notes.forEach(function (note, index) {

        displayNote(note, index);

    });

}
searchInput.addEventListener("input", function () {

    const searchText = searchInput.value.toLowerCase();

    const allNotes = notesContainer.querySelectorAll("div");

    allNotes.forEach(function(noteCard) {

        const noteText =
            noteCard.querySelector("p").textContent.toLowerCase();

        if (noteText.includes(searchText)) {
            noteCard.style.display = "block";
        } else {
            noteCard.style.display = "none";
        }

    });

});
themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeBtn.textContent = "☀️ Light Mode";
    } else {
        themeBtn.textContent = "🌙 Dark Mode";
    }
});