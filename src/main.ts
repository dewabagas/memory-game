type Status = "hidden" | "revealed" | "matched";

interface Card {
  value: string;
  status: Status;
}

const app = document.getElementById("app")!;
const restartButton = document.getElementById("restart")!;
const countInput = document.getElementById("count") as HTMLInputElement;

const allFruits = ["🍎", "🍌", "🍒", "🍇", "🍊", "🍓", "🥝", "🍑"];

let deck: Card[] = [];
let tries = 0;

function newGame(): void {
  let pairCount = Number(countInput.value);
  if (!pairCount || pairCount < 2) pairCount = 2;
  if (pairCount > allFruits.length) pairCount = allFruits.length;

  const values = allFruits.slice(0, pairCount);
  deck = [...values, ...values]
    .map((value): Card => ({ value, status: "hidden" }))
    .sort(() => Math.random() - 0.5);
  tries = 0;
  render();
}

function flip(index: number): void {
  const card = deck[index];
  const revealed = deck.filter((c) => c.status === "revealed");

  if (card.status !== "hidden" || revealed.length === 2) return;

  card.status = "revealed";

  if (revealed.length === 1) {
    tries++;
    const first = revealed[0];
    if (first.value === card.value) {
      first.status = "matched";
      card.status = "matched";
    } else {
      setTimeout(() => {
        first.status = "hidden";
        card.status = "hidden";
        render();
      }, 800);
    }
  }

  render();
}

function render(): void {
  app.innerHTML = "";

  const info = document.createElement("p");
  info.textContent = `Tries: ${tries}`;
  app.appendChild(info);

  if (deck.every((c) => c.status === "matched")) {
    const win = document.createElement("p");
    win.textContent = "🎉 You won!";
    app.appendChild(win);
  }

  const board = document.createElement("div");
  board.className = "board";
  deck.forEach((card, index) => {
    const button = document.createElement("button");
    button.className = "card " + card.status;
    button.textContent = card.status === "hidden" ? "" : card.value;
    button.onclick = () => flip(index);
    board.appendChild(button);
  });
  app.appendChild(board);
}

restartButton.onclick = newGame;
countInput.onchange = newGame; 

newGame();
