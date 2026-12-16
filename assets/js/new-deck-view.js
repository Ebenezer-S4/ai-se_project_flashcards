import { fetchedDecks } from "./decks.js";
import { addDeck } from "./api.js";

const form = document.querySelector("#new-deck-form");
const submitBtn = form.querySelector('button[type="submit"]');
const textarea = form.querySelector("textarea");

const errorModal = document.querySelector("#error-modal");
const errorMessage = errorModal.querySelector(".modal__error");
const errorCloseBtn = errorModal.querySelector(".modal__close");

errorCloseBtn.addEventListener("click", () => {
  errorModal.classList.remove("modal_visible");
});

/**
 * Displays a message in the error modal.
 *
 * @param {string} message - The error message to display.
 * @returns {void}
 */
export function showError(message) {
  errorMessage.textContent = message;
  errorModal.classList.add("modal_visible");
}

/**
 * Enables the new deck form's submit button.
 *
 * @returns {void}
 */
export function disableSubmitBtn() {
  submitBtn.disabled = false;
}

form.addEventListener("submit", (evt) => {
  evt.preventDefault();

  const values = Object.fromEntries(new FormData(form));
  let jsonData;

  try {
    jsonData = JSON.parse(values["deck-json"]);
  } catch (error) {
    showError("Invalid JSON. Please check your commas, quotes, and brackets.");
    return;
  }
  if (
    jsonData === null ||
    typeof jsonData.name !== "string" ||
    jsonData.name.length < 2 ||
    jsonData.name.length > 80
  ) {
    showError("Deck name must be a string between 2 and 80 characters.");
    return;
  }

  if (!Array.isArray(jsonData.cards)) {
    showError("The cards field must be an array.");
    return;
  }

  const color = normalizeColor(values.color);
  if (
    typeof jsonData.color === "string" &&
    jsonData.color.toLowerCase() !== color
  ) {
    showError(
      "The JSON color must match the color selected in the color picker.",
    );
    return;
  }

  addDeck({
    name: jsonData.name,
    color,
    cards: jsonData.cards,
  })
    .then((deck) => {
      fetchedDecks.push(deck);
      form.reset();
      window.location.hash = "deck/" + deck._id;
    })
    .catch((error) => {
      showError(String(error));
    });
});

/**
 * Normalizes a six-digit hexadecimal color, defaulting to green.
 *
 * @param {string} color - The selected color, with or without a #.
 * @returns {string} A hexadecimal color beginning with #.
 */
function normalizeColor(color) {
  if (!color) return "#64d583";

  const hex = color.replace(/^#/, "");

  if (!/^[0-9a-fA-F]{6}$/.test(hex)) {
    return "#64d583";
  }

  return "#" + hex.toLowerCase();
}
