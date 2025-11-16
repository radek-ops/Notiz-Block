let allNotes = { 'notes': [], 'trashNotes': [] };
let input = document.getElementById("input");
input.innerHTML = inputeNotes();
let currentNotes = document.getElementById("content");
let trashNotesRef = document.getElementById("trash_content");


function init() {
  saveAndloadFromLocalStorage();
  renderNotesAndTrash();
}


function renderNotesAndTrash() {
  currentNotes.innerHTML = "";
  for (let index = 0; index < allNotes.notes.length; index++) {
    currentNotes.innerHTML += getList(index);
  }
  trashNotesRef.innerHTML = "";
  for (let index = 0; index < allNotes.trashNotes.length; index++) {
    trashNotesRef.innerHTML += trashList(index);
  }
}


function addNotesAndSave() {
  let noteInputRef = document.getElementById("note_input");
  let noteInput = noteInputRef.value;
  if (noteInput.length === 0) {
    alert("Bitte geben Sie eine Notiz ein!");
    return;
  }
  allNotes.notes.push(noteInput);
  saveAndloadFromLocalStorage();
  renderNotesAndTrash();
  noteInputRef.value = '';
}


function transToTrash(indexNote) {
  let trash = allNotes.notes.splice(indexNote, 1);
  allNotes.trashNotes.push(trash);
  saveAndloadFromLocalStorage();
  saveTrashToLocalStorage();
  renderNotesAndTrash();
}


function saveAndloadFromLocalStorage() {
   localStorage.setItem('notes', JSON.stringify(allNotes.notes)); //save notes in local Strorage and change "notes" to string
  let storedNotes = localStorage.getItem('notes'); // read Local Storage  Notes '
  if (storedNotes) {
    allNotes.notes = JSON.parse(storedNotes); //JSON.parse = change from string to array or save
  }
}


function saveTrashToLocalStorage() {
  localStorage.setItem('trashNotes', JSON.stringify(allNotes.trashNotes));   // setItems = (save) // JSON.stringify = change array to string 
  let storedTrashNotes = localStorage.getItem('trashNotes'); // show trash  content 
  if (storedTrashNotes) {
    allNotes.trashNotes = JSON.parse(storedTrashNotes);
  }
}


function deleteNotes(indextrash) {
  allNotes.trashNotes.splice(indextrash, 1);
  renderNotesAndTrash();
  localStorage.removeItem('trashNotes');
}


function notizRestore(indexRestore) {
 let restore =  allNotes.trashNotes.splice(indexRestore, 1);
 allNotes.notes.push(restore);    
  renderNotesAndTrash();
}