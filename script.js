const noteInput = document.getElementById("noteInput");
const saveBtn = document.getElementById("saveBtn");
const notesContainer = document.getElementById("notesContainer");

saveBtn.addEventListener("click", function () {

    const noteText = noteInput.value;
    localStorage.setItem("lastNote", noteText);

    if (noteText.trim() === "") {
        return;
    }

    const newNote = document.createElement("div");

    const noteTextElement = document.createElement("p");
    noteTextElement.textContent = noteText;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", function () {
        newNote.remove();
    });

    newNote.appendChild(noteTextElement);
    newNote.appendChild(deleteBtn);

    notesContainer.appendChild(newNote);

    noteInput.value = "";

});
const savedNote = localStorage.getItem("lastNote");

if (savedNote) {
    const noteDiv = document.createElement("div");

    const noteText = document.createElement("p");
    noteText.textContent = savedNote;

    noteDiv.appendChild(noteText);

    notesContainer.appendChild(noteDiv);
}