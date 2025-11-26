// { } = Ein Objekt 
// [ ] = Leere Arrays (Listen) für die Notizen(Arrays).
let allNotes = { 'notes': [], 'trashNotes': [] };

// ("input") = String.
let input = document.getElementById("input");
input.innerHTML = inputeNotes();
let currentNotes = document.getElementById("content");
let trashNotesRef = document.getElementById("trash_content");


function init() {
  loadData();            // () = Aufruf der Lade-Funktion (local Storage )
  renderNotesAndTrash(); // () = Aufruf der Anzeige-Funktion
}


// (indexNote, startKey, destinationKey) = Parameter (Platzhalter).
function moveNotes(indexNote, startKey, destinationKey) {

  // [startKey] = Dynamischer Zugriff. Wert der Variable (z.B. "notes") wählt das Array im Objekt.
  // (indexNote, 1) = Argumente für splice: Starte bei Position 'indexNote', löschen mit '1' 
  // [0] = Array-Zugriff. Holt das erste (und einzige) ausgeschnittene Element aus dem Rückgabe-Array , aus den []. 
  let toMove = allNotes[startKey].splice(indexNote, 1)[0]; // splice  gibt Array zurück und mit [0] hollt man den String raus . 

  // [destinationKey] = Wählt das Ziel-Array (z.B. "trashNotes").
  allNotes[destinationKey].push(toMove);
  updateLocalStorage();
  renderNotesAndTrash();
}


function transToTrash(indexNote) {
  // (indexNote, 'notes', 'trashNotes') = Übergibt die Werte an moveNotes:
  // indexNote =  IndexNummer,  'notes' = Von wo?,  'trashNotes' =  Wohin?
  moveNotes(indexNote, 'notes', 'trashNotes'); // Von 'notes' zu 'trashNotes'
}

function transToNotes(indexTrash) {
  // Hier geht es andersrum: Von 'trashNotes' zu 'notes'.
  moveNotes(indexTrash, 'trashNotes', 'notes');
}


function renderNotesAndTrash() {
  currentNotes.innerHTML = "";
  // (let index = 0; ...; index++) = Schleifen-Steuerung in runden Klammern.
  // allNotes.notes.length = Eigenschaftswert (Länge des Arrays).
  for (let index = 0; index < allNotes.notes.length; index++) {
    // (index) = Übergibt die aktuelle Nummer an getList, damit das HTML für DIESE Notiz gebaut wird.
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

  // (noteInput.length === 0) = Bedingung. Prüft, ob der Text leer ist.
  if (noteInput.length === 0) {
    // ("...") = String. Der Text, der im Popup erscheint.
    alert("Bitte geben Sie eine Notiz ein!");
    return;
  }

  allNotes.notes.push(noteInput);
  updateLocalStorage();
  renderNotesAndTrash();
  noteInputRef.value = ''; // Leert das Eingabefeld.
}


function updateLocalStorage() {
  // ('notes', ...) = Der "Schlüssel" (Name), unter dem gespeichert wird.
  // (allNotes.notes) = Das Array, das in einen String umgewandelt wird (JSON.stringify).
  localStorage.setItem('notes', JSON.stringify(allNotes.notes));
  localStorage.setItem('trashNotes', JSON.stringify(allNotes.trashNotes));
}


function loadData() {
  // ('notes') = Schlüssel, der aus dem Speicher gelesen werden soll.
  let storedNotes = localStorage.getItem('notes');
  let storedTrashNotes = localStorage.getItem('trashNotes');
  
  if (storedNotes) {
       allNotes.notes = JSON.parse(storedNotes);
  }
  if (storedTrashNotes) {
    allNotes.trashNotes = JSON.parse(storedTrashNotes);
  }
}


// (deleteIndex) = Die Nummer der Notiz im Müll, die endgültig weg soll.
function deleteNotes(deleteIndex) {
  // (deleteIndex, 1) = Starte bei 'deleteIndex', löschen mit  '1'
  // Hier kein [0], da wir den gelöschten Wert nicht mehr brauchen (er verschwindet einfach).
  allNotes.trashNotes.splice(deleteIndex, 1);
  updateLocalStorage();
  renderNotesAndTrash();
}