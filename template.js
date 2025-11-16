function getList(index) {
  return `<p class="note_item"> 
    <span class="note_text">${"-" + allNotes.notes[index]}</span>
    <input class="checkbox_style" type="checkbox">
    <button class="closeButton" onclick="transToTrash(${index})" "type="button">
    <img class="trash_img" src="./assets/img/icons/icons8-mülleimer-50.png" alt="Mülleimer">
    </button></p>`;
}


function inputeNotes() {
  return `<input class="input_notes" id="note_input" type="text" required placeholder="Trage hier deine Notizen ein">
            <button class="notiz_button" onclick="addNotesAndSave()" type="button">Notiz hinzufügen</button>`
}



function trashList(index) {
  return `<p class="note_item">
     <span class="note_text">${"-" + allNotes.trashNotes[index]}</span>
      <button class="closeButton" onclick="deleteNotes(${index})" type="button">
      <img title="entgültig löschen" src="./assets/img/icons/icons8-mülleimer-50.png" alt="Mülleimer">
      </button><button id="notizRestore" onclick="notizRestore(${index})"class="restore_button restore"><span class="restore">Wiederherstellen</span></button></p>`;
} 