let terms = [];

function saveTerm() {
    let termInput = document.getElementById("termInput");
    let definitionInput = document.getElementById("definitionInput");
    let message = document.getElementById("message");
    let termValue = termInput.value.trim();
    let definitionValue = definitionInput.value.trim();

    if (termValue === "" || definitionValue === "") {
        message.textContent = "Please enter both a term and definition";
        return;
    }

    let newTerm = {
        term: termValue,
        definition: definitionValue
    };

    terms.push(newTerm);

    termInput.value = "";
    definitionInput.value = "";
    message.textContent = "Term saved";
}

function generateFlashcards() {
    let flashcardGrid = document.getElementById("flashcardGrid");
    let message = document.getElementById("message");
    let html = "";

    if (terms.length === 0) {
        message.textContent = "Add at least 1 term first";
        flashcardGrid.innerHTML = "";
        return;
    }

    for (let i = 0; i < terms.length; i++) {
        html += `
            <div class="flashcard" onclick="flipCard(${i})">
                <div class="flashcard-inner" id="${i}">
                    <div class="front">${terms[i].term}</div>
                    <div class="back">${terms[i].definition}</div>
                </div>
            </div>
        `;
    }

    flashcardGrid.innerHTML = html;
    message.textContent = "Tip: Click a flashcard to flip it.";
}

function flipCard(index) {
    let card = document.getElementById(index);

    if (card.style.transform == "rotateY(180deg)") {
        card.style.transform = "rotateY(0deg)";
    } else {
        card.style.transform = "rotateY(180deg)";
    }
}

function clearAll() {
    terms = [];
    generateFlashcards()
}
