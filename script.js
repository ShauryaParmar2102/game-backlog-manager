// Save the current Kanban board to localStorage
function saveBoard() {
    const boardData = [];

    document.querySelectorAll(".game-column").forEach((column) => {
        boardData.push({
            id: column.dataset.id,
            cards: column.querySelector(".game-cards").innerHTML
        });
    });

    localStorage.setItem("gameBoard", JSON.stringify(boardData));
}

// Load the saved game board from localStorage
function loadBoard() {

    // Get saved board data
    const savedBoard = localStorage.getItem("gameBoard");

    // Stop if there is no saved board
    if(!savedBoard) {
        return;
    }

    // Convert saved text back into JavaScript data
    const boardData = JSON.parse(savedBoard);

    //Loop through each saved column
    boardData.forEach((columnData) => {

    // Find the matching game card container
        const column = document.querySelector(
            `.game-column[data-id="${columnData.id}"] .game-cards`
        );

        //Put the saved cards back into the column
        column.innerHTML = columnData.cards;
    });
}
// Load saved cards when the page opens
loadBoard();

// Update empty messages when the page opens
document.querySelectorAll(".game-cards").forEach((column) => {
    updateEmptyMessage(column);
});

// ========================================
// EMPTY MESSAGES AND GAME COUNTERS
// ========================================

function updateEmptyMessage(column) {

    // Find the empty message in the column
    let message = column.querySelector(".empty-message");

    // Find all game cards in the column
    const cards = column.querySelectorAll(".game-card");

    // Find the game counter in the parent column
    const counter = column.closest(".game-column")
        .querySelector(".game-count");

    // Update the counter with the number of games
    counter.textContent = cards.length;

    // If there are no cards
    if (cards.length === 0) {

        // Create the message if it does not exist
        if (!message) {
            message = document.createElement("p");
            message.classList.add("empty-message");
            message.textContent = "No games yet";

            column.appendChild(message);
        }

        // Show the message
        message.style.display = "block";

    } else {

        // Hide the message if cards exist
        if (message) {
            message.style.display = "none";
        }
    }
}

// ========================================
// DRAG AND DROP - EXISTING GAME CARDS
// ========================================

// Select all game cards and loop through each one
document.querySelectorAll(".game-card").forEach((card) => {

    // Run when the user starts dragging a card
    card.addEventListener("dragstart", (e) => {

        // Add the dragging class
        e.currentTarget.classList.add("dragging");

    });

    // Run when the user stops dragging a card
    card.addEventListener("dragend", (e) => {

        // Remove the dragging class
        e.currentTarget.classList.remove("dragging");

    });

});

// ========================================
// DRAG AND DROP - GAME COLUMNS
// ========================================

// Select all game card columns and loop through each one
document.querySelectorAll(".game-cards").forEach((column) => {

    // Run when a dragged card moves over the column
    column.addEventListener("dragover", (e) => {

        // Allow cards to be dropped into the column
        e.preventDefault();

        // Add hover styling to the column
        e.currentTarget.classList.add("cards-hover");
    });

    // Run when the dragged card leaves the column
    column.addEventListener("dragleave", (e) => {
        e.currentTarget.classList.remove("cards-hover");
    });

    // Run when a dragged card is dropped into the column
    column.addEventListener("drop", (e) => {

        // Prevent the default drop behaviour
        e.preventDefault();

        // Remove the hover effect from the column
        e.currentTarget.classList.remove("cards-hover");

        // Find the card that is currently being dragged
        const dragCard = document.querySelector(".game-card.dragging");

        if (dragCard) {

            // Remember the column the card came from
            const oldColumn = dragCard.parentElement;

            // Move the dragged card into the new column
            e.currentTarget.appendChild(dragCard);

            // Remove the dragging class before saving
            dragCard.classList.remove("dragging");

            // Update empty messages for both columns
            updateEmptyMessage(oldColumn);
            updateEmptyMessage(e.currentTarget);

            // Save board after moving the card
            saveBoard();
        }
    });
});

// Select all delete buttons and loop through each one
document.querySelectorAll(".delete-card").forEach((button) => {

    // Run when a delete button is clicked
    button.addEventListener("click", (e) => {

        // Find the card containing the clicked delete button
        const card = e.currentTarget.closest(".game-card");

        // Remember the parent column
        const parentColumn = card.parentElement;

        // Delete the card
        card.remove();

        // Update the empty message
        updateEmptyMessage(parentColumn);

        // Save board after deleting
        saveBoard();
    });
});

// Run when the Add Game button is clicked
document.getElementById("addGameBtn").addEventListener("click", () => {

    // Get the game title and remove extra spaces
    const title = document.getElementById("gameTitle").value.trim();

    // Get the selected column ID
    const columnId = document.getElementById("gameStatus").value;

    // Get the selected priority
    const priority = document.getElementById("gamePriority").value;

    if (!title) {
        alert("Title Required!");
        return;
    }

    // Create a new game card
    const card = document.createElement("div");

    // Add the game-card class
    card.classList.add("game-card");

    // Make the new card draggable
    card.setAttribute("draggable", "true");

// New game card HTML
card.innerHTML = `
    <div class="card-header">
        <div class="badge ${priority}">
            <span>${priority.charAt(0).toUpperCase() + priority.slice(1)} Priority</span>
        </div>

        <i class="fa-solid fa-grip-vertical drag-icon"></i>
    </div>

    <p class="card-title"></p>

    <div class="card-infos">
        <div class="card-icons">
            <i class="fa-solid fa-gamepad"></i>
            <span>Video game</span>
        </div>

        <div class="card-actions">
            <button class="edit-card" aria-label="Edit game">
                <i class="fa-solid fa-pen"></i>
            </button>

            <button class="delete-card" aria-label="Delete game">
                <i class="fa-solid fa-trash"></i>
            </button>
        </div>
    </div>
`;

// ========================================
// NEW GAME CARD EVENT HANDLERS
// ========================================

card.querySelector(".card-title").textContent = title;

    // Find the delete button inside the newly created card
        const deleteButton = card.querySelector(".delete-card");

        deleteButton.addEventListener("click", () => {

        // Remember the parent column
        const parentColumn = card.parentElement;

        // Delete the new card
        card.remove();

        // Update the empty message and game counter
        updateEmptyMessage(parentColumn);

        // Save board after deleting
        saveBoard();
    });

        // Enable drag and drop for newly created game cards
            card.addEventListener("dragstart", (e) => {

        // Add the "dragging" class to the card being dragged
            e.currentTarget.classList.add("dragging");
        });

        // Run when the user stops dragging the card
        card.addEventListener("dragend", (e) => {

            // Remove the "dragging" class when dragging finishes
            e.currentTarget.classList.remove("dragging");
        });

        // Find the Kanban column selected by the user
        const targetColumn = document.querySelector(
    `.game-column[data-id="${columnId}"] .game-cards`);

        // Add the new card into the selected column
        targetColumn.appendChild(card);

        // Hide No tasks yet when a task is added
        updateEmptyMessage(targetColumn);

        // Save board after adding a card
        saveBoard();

        // Clear the task title input after adding the card
        document.getElementById("gameTitle").value = "";
});

// ========================================
// EDIT GAME FUNCTIONALITY
// ========================================

// Run when an edit button is clicked
document.addEventListener("click", (e) => {

    // Find the clicked edit button
    const editButton = e.target.closest(".edit-card");

    // Stop if the edit button was not clicked
    if (!editButton) {
        return;
    }

    // Find the game card containing the edit button
    const card = editButton.closest(".game-card");

    // Find the current game title
    const titleElement = card.querySelector(".card-title");

    // Ask the user to enter a new title
    const newTitle = prompt("Edit game title:", titleElement.textContent);

    // Stop if the user cancels or enters an empty title
    if (!newTitle || !newTitle.trim()) {
        return;
    }

    // Update the game title
    titleElement.textContent = newTitle.trim();

    // Save the updated board
    saveBoard();
});