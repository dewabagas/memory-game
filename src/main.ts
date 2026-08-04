interface Card {
  value: string;
  revealed: boolean;
}

const app = document.getElementById("app");

const deck: Card[] = [
  { value: "🍎", revealed: false },
  { value: "🍎", revealed: false },
  { value: "🍌", revealed: false },
  { value: "🍌", revealed: false },
  { value: "🍒", revealed: false },
  { value: "🍒", revealed: false },
];

function createBoard(): void {
  if (!app) return;

  const board = document.createElement("div");
  board.className = "board";

  for (const card of deck) {
    const button = document.createElement("button");
    button.className = "card";
    button.addEventListener("click", () => flip(card, button));
    board.appendChild(button);
  }

  app.appendChild(board);
}

function flip(card: Card, button: HTMLElement): void {
  card.revealed = !card.revealed;
  button.classList.toggle("revealed", card.revealed);
  button.textContent = card.revealed ? card.value : "";
}

createBoard();
