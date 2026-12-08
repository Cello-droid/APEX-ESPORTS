
// ========================================
// NIGHTFALL APEX ESPORTS
// EDITABLE PLAYER ROSTER
// ========================================

// Default team roster
const defaultPlayers = [
    {
        id: 1,
        name: "PLAYER ONE",
        role: "Team Captain",
        gameId: "NF-001"
    },
    {
        id: 2,
        name: "PLAYER TWO",
        role: "Assault",
        gameId: "NF-002"
    },
    {
        id: 3,
        name: "PLAYER THREE",
        role: "Support",
        gameId: "NF-003"
    },
    {
        id: 4,
        name: "PLAYER FOUR",
        role: "Sniper",
        gameId: "NF-004"
    },
    {
        id: 5,
        name: "PLAYER FIVE",
        role: "Flex",
        gameId: "NF-005"
    }
];

// Load saved players or use the default roster
let players = JSON.parse(localStorage.getItem("nightfallPlayers"))
    || defaultPlayers;

// HTML elements
const rosterGrid = document.getElementById("rosterGrid");
const playerModal = document.getElementById("playerModal");
const playerForm = document.getElementById("playerForm");

const addPlayerBtn = document.getElementById("addPlayerBtn");
const cancelPlayerBtn = document.getElementById("cancelPlayerBtn");

const modalTitle = document.getElementById("modalTitle");

const playerId = document.getElementById("playerId");
const playerName = document.getElementById("playerName");
const playerRole = document.getElementById("playerRole");
const playerGameId = document.getElementById("playerGameId");


// ========================================
// SAVE ROSTER TO LOCAL STORAGE
// ========================================

function savePlayers() {
    localStorage.setItem(
        "nightfallPlayers",
        JSON.stringify(players)
    );
}


// ========================================
// DISPLAY PLAYER CARDS
// ========================================

function displayPlayers() {

    rosterGrid.innerHTML = "";

    players.forEach((player) => {

        const playerCard = document.createElement("div");
        playerCard.className = "player-card";

        const name = document.createElement("h3");
        name.textContent = player.name;

        const role = document.createElement("p");
        role.textContent = player.role;

        const gameId = document.createElement("p");
        gameId.textContent = "Game ID: " + (player.gameId || "Not provided");

        const actions = document.createElement("div");
        actions.className = "player-actions";

        const editButton = document.createElement("button");
        editButton.textContent = "EDIT";
        editButton.className = "edit-btn";

        editButton.addEventListener("click", () => {
            editPlayer(player.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "DELETE";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {
            deletePlayer(player.id);
        });

        actions.append(editButton, deleteButton);

        playerCard.append(name, role, gameId, actions);

        rosterGrid.appendChild(playerCard);
    });
}


// ========================================
// OPEN ADD PLAYER FORM
// ========================================

addPlayerBtn.addEventListener("click", () => {

    playerForm.reset();

    playerId.value = "";

    modalTitle.textContent = "ADD PLAYER";

    playerModal.classList.add("active");
});


// ========================================
// ADD OR UPDATE PLAYER
// ========================================

playerForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const id = playerId.value;

    const newPlayer = {
        id: id ? Number(id) : Date.now(),
        name: playerName.value.trim(),
        role: playerRole.value.trim(),
        gameId: playerGameId.value.trim()
    };

    if (!newPlayer.name || !newPlayer.role) {
        alert("Please enter the player name and role.");
        return;
    }

    if (id) {

        // Update existing player
        players = players.map((player) =>
            player.id === Number(id) ? newPlayer : player
        );

    } else {

        // Add new player
        players.push(newPlayer);
    }

    savePlayers();

    displayPlayers();

    closeModal();
});


// ========================================
// EDIT PLAYER
// ========================================

function editPlayer(id) {

    const player = players.find((p) => p.id === id);

    if (!player) return;

    playerId.value = player.id;
    playerName.value = player.name;
    playerRole.value = player.role;
    playerGameId.value = player.gameId;

    modalTitle.textContent = "EDIT PLAYER";

    playerModal.classList.add("active");
}


// ========================================
// DELETE PLAYER
// ========================================

function deletePlayer(id) {

    const confirmDelete = confirm(
        "Are you sure you want to remove this player?"
    );

    if (!confirmDelete) return;

    players = players.filter((player) => player.id !== id);

    savePlayers();

    displayPlayers();
}


// ========================================
// CLOSE MODAL
// ========================================

function closeModal() {

    playerModal.classList.remove("active");

    playerForm.reset();

    playerId.value = "";
}

cancelPlayerBtn.addEventListener("click", closeModal);


// ========================================
// INITIALIZE ROSTER
// ========================================

displayPlayers();
