let notes = [];
let trashNotes = [];
let inputAndButton = document.getElementById("input_and_button");
inputAndButton.innerHTML = inputeNotes();


function init() {
  renderNotes();
  inputeNotes();
  trashRenderNotes();
    }


function renderNotes() {
 loadFromLocalStorage();
 loadFromTrashLocalStorage();
       

  let currentNotes = document.getElementById("content");
  currentNotes.innerHTML = "";
 

  for (let index = 0; index < notes.length; index++) {
    //let note = notes[index]; muss hier nicht stehen siehe getList das langt.
    currentNotes.innerHTML += getList(index);
  }


  function getList(index) {
    return `<p class="note_item"> 
    <span class="note_text">${"-" + notes[index]}</span>
    <input class="checkbox_style" type="checkbox">
    <button class="closeButton" onclick="transToTrash(${index}); removeNote(${index}) " type="button">
    <img class="trash_img" src="./assets/img/icons/icons8-mülleimer-50.png" alt="Mülleimer">
        </button></p>`;
  } //deleteNotes(${index}) der Wert  wird an die funktion deleteNotes(indexNote) übergeben.

if (saveTrashToLocalStorage() == true) {
     transToTrash();

}


function removeNote(indextrash) {
 notes.splice(indextrash, 1);
 }

}


function trashRenderNotes() {
  let trashNotesRef = document.getElementById("trash_content");
  trashNotesRef.innerHTML = "";
  for (let index = 0; index < trashNotes.length; index++) {
    //let note = notes[index]; muss hier nicht stehen siehe getList das langt.
    trashNotesRef.innerHTML += trashList(index);
  }


  function trashList(index) {
    return `<p class="note_item">
     <span class="note_text">${"-" + trashNotes[index]}</span>
      <button class="closeButton" onclick="deleteNotes(${index})" type="button">
      <img title="entgültig löschen" src="./assets/img/icons/icons8-mülleimer-50.png" alt="Mülleimer">
      </button></p>`;
  } //deleteNotes(${index}) der Wert  wird an die funktion deleteNotes(indexNote) übergeben.
}


function inputeNotes() {
  return `<input class="input_notes" id="note_input" type="text" required placeholder="Trage hier deine Notizen ein">
            <button class="notiz_button" onclick="addNotesAndSave()" type="button">Notiz hinzufügen</button>`
}


function addNotesAndSave() {
  let noteInputRef = document.getElementById("note_input");
  let noteInput = noteInputRef.value;
  if (noteInput.length === 0) {
    alert("Bitte geben Sie eine Notiz ein!");
    return;
  }
  notes.push(noteInput);
  saveToLocalStorage();
  renderNotes();
  noteInputRef.value = '';
}


function saveToLocalStorage() {
  //  Key  = 'notes' und mit JSON.stringify wandle ich den Array  in einen String 
  // sonst kann es im Localen  Browser-Speicher nicht gespeichert werden.
  localStorage.setItem('notes', JSON.stringify(notes));
}


function loadFromLocalStorage() {
   let storedNotes = localStorage.getItem('notes'); // Daten aus dem lokalen Speicher des Browsers  zu lesen, über den Key 'notes'
     if (storedNotes) {
     notes = JSON.parse(storedNotes); //JSON.parse = von string in array umwandeln ode speichern 
  }
}


function saveTrashToLocalStorage() {
  localStorage.setItem('trashNotes', JSON.stringify(trashNotes)); // setItems = (speichern) // JSON.stringify = in string umwandeln, son keine speichern möglich 

}


function loadFromTrashLocalStorage() {
  let storedTrashNotes = localStorage.getItem('trashNotes');
      console.log(storedTrashNotes);
          if (storedTrashNotes) {
    trashNotes = JSON.parse(storedTrashNotes);
    console.log(trashNotes);
    
  }
}


function transToTrash(indexNote) {
  let trash = notes.splice(indexNote, 1);
  trashNotes.push(trash);
  saveToLocalStorage();//  Notizen speichern (da sich das "notes" Array geändert hat)
  saveTrashToLocalStorage();
  renderNotes();
  trashRenderNotes();
}


function deleteNotes(indextrash) {
  trashNotes.splice(indextrash, 1);
  trashRenderNotes();
  deleteTrashItems();

}

function deleteTrashItems() {
  localStorage.removeItem('trashNotes');
  }

