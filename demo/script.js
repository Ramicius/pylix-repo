// 6x6 Sudoku (numbers 1–6) with 2x3 blocks

const SIZE = 6;

// Full valid solution
const solutionGrid = [
  [1, 2, 3, 4, 5, 6],
  [4, 5, 6, 1, 2, 3],
  [2, 3, 4, 5, 6, 1],
  [5, 6, 1, 2, 3, 4],
  [3, 4, 5, 6, 1, 2],
  [6, 1, 2, 3, 4, 5],
];

// Puzzle (0 = empty)
const puzzleGrid = [
  [1, 2, 3, 4, 5, 6],
  [4, 5, 6, 1, 2, 3],
  [2, 3, 4, 5, 6, 1],
  [5, 6, 1, 2, 3, 4],
  [3, 4, 5, 6, 1, 2],
  [6, 1, 0, 0, 4, 0],
];

let cellInputs = [];
let puzzleSolved = false;

const API_BASE_URL = "http://localhost:4000/v1/transaction";
const API_KEY = "pylix_f6bb72aad4c3470587e0dde850120baf";
const COIN_ID = "693279cdcc0dd700e42a6e0d";

document.addEventListener("DOMContentLoaded", () => {
  const gridElement = document.getElementById("sudoku-grid");
  const checkBtn = document.getElementById("check-btn");
  const clearBtn = document.getElementById("clear-btn");
  const resetBtn = document.getElementById("reset-btn");

  const rewardBtn = document.getElementById("reward-btn");

  renderGrid(gridElement);

  checkBtn.addEventListener("click", handleCheck);
  clearBtn.addEventListener("click", clearErrors);
  resetBtn.addEventListener("click", resetPuzzle);

  if (rewardBtn) {
    rewardBtn.addEventListener("click", handleReward);
  }
});

function renderGrid(gridElement) {
  gridElement.innerHTML = "";
  cellInputs = [];

  for (let r = 0; r < SIZE; r++) {
    const row = document.createElement("tr");
    const rowInputs = [];

    for (let c = 0; c < SIZE; c++) {
      const cell = document.createElement("td");
      const input = document.createElement("input");
      input.setAttribute("maxlength", "1");
      input.dataset.row = r.toString();
      input.dataset.col = c.toString();

      const value = puzzleGrid[r][c];

      if (value !== 0) {
        input.value = value;
        input.classList.add("fixed");
        input.readOnly = true;
      } else {
        input.addEventListener("input", handleInput);
      }

      cell.appendChild(input);
      row.appendChild(cell);
      rowInputs.push(input);
    }

    gridElement.appendChild(row);
    cellInputs.push(rowInputs);
  }
}

function handleInput(e) {
  const input = e.target;
  const val = input.value.trim();

  // Number must be 1-6
  if (!/^[1-6]$/.test(val)) {
    input.value = "";
  }

  input.classList.remove("correct", "incorrect");
  showMessage("");
}

function handleCheck() {
  let allFilled = true;
  let allCorrect = true;

  const amountInput = document.getElementById("amount-input");

  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      const input = cellInputs[r][c];

      if (input.classList.contains("fixed")) continue;

      const val = input.value.trim();
      if (val === "") {
        allFilled = false;
        input.classList.remove("correct", "incorrect");
        continue;
      }

      const num = parseInt(val, 10);
      if (num === solutionGrid[r][c]) {
        input.classList.add("correct");
        input.classList.remove("incorrect");
      } else {
        input.classList.add("incorrect");
        input.classList.remove("correct");
        allCorrect = false;
      }
    }
  }

  if (!allFilled) {
    puzzleSolved = false;
    showMessage("Some cells are still empty.", "warn");
  } else if (allCorrect) {
    puzzleSolved = true;
    amountInput.value = "10";
    showMessage("🎉 Great job! You solved the puzzle!", "success");
  } else {
    puzzleSolved = false;
    showMessage("There are some mistakes. Red cells are incorrect.", "error");
  }
}

function clearErrors() {
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      const input = cellInputs[r][c];
      if (input.classList.contains("incorrect")) {
        input.value = "";
      }
      input.classList.remove("incorrect", "correct");
    }
  }
  showMessage("");
}

function resetPuzzle() {
  puzzleSolved = false;

  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      const input = cellInputs[r][c];
      const initialVal = puzzleGrid[r][c];

      if (initialVal !== 0) {
        input.value = initialVal;
        input.classList.add("fixed");
        input.readOnly = true;
      } else {
        input.value = "";
        input.readOnly = false;
        input.classList.remove("fixed");
      }
      input.classList.remove("incorrect", "correct");
    }
  }
  showMessage("");
}

function showMessage(text, type = "") {
  const msg = document.getElementById("message");
  msg.textContent = text;

  if (type === "success") {
    msg.style.color = "#16a34a";
  } else if (type === "error") {
    msg.style.color = "#dc2626";
  } else if (type === "warn") {
    msg.style.color = "#ca8a04";
  } else {
    msg.style.color = "#111827";
  }
}

// send API request to create transaction
async function handleReward() {
  const walletInput = document.getElementById("wallet-input");
  const amountInput = document.getElementById("amount-input");
  const txMessage = document.getElementById("tx-message");

  txMessage.textContent = "";
  txMessage.style.color = "#111827";

  if (!puzzleSolved) {
    txMessage.textContent = "Please solve the Sudoku and click Check before claiming a reward.";
    txMessage.style.color = "#ca8a04";
    return;
  }

  const userWallet = walletInput.value.trim();
  const amount = Number(amountInput.value);

  if (!userWallet) {
    txMessage.textContent = "Wallet address is required.";
    txMessage.style.color = "#dc2626";
    return;
  }

  if (!amount || amount <= 0) {
    txMessage.textContent = "Amount must be greater than 0.";
    txMessage.style.color = "#dc2626";
    return;
  }

  if (!API_KEY || API_KEY === "YOUR_API_KEY_HERE") {
    txMessage.textContent = "API key is not configured in the frontend.";
    txMessage.style.color = "#dc2626";
    return;
  }

  if (!COIN_ID || COIN_ID === "YOUR_COIN_ID_HERE") {
    txMessage.textContent = "CoinId is not configured in the frontend.";
    txMessage.style.color = "#dc2626";
    return;
  }

  const payload = {
    CoinId: COIN_ID,
    userWallet,
    amount,
  };

  try {
    const res = await fetch(API_BASE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": API_KEY,
        "x-admin-secret": "dev-admin-only-change-me"
      },
      body: JSON.stringify(payload),
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      const errorMsg = data?.error || `Request failed with status ${res.status}`;
      throw new Error(errorMsg);
    }

    txMessage.textContent = `✅ Transaction created! ID: ${data.id}, amount: ${data.amount}`;
    txMessage.style.color = "#16a34a";
  } catch (err) {
    txMessage.textContent = `❌ ${err.message || "Something went wrong creating the transaction."}`;
    txMessage.style.color = "#dc2626";
  }
}