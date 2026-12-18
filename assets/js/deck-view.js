import { deleteCard, addCard, updateCard } from "./api.js";
import { showError } from "./new-deck-view.js";
import { hexToString } from "./colors.js";

const cardFormTemplate = document.querySelector("#card-form-template");
const flashcardTemplate = document.querySelector("#flashcard-template");
const deckView = document.querySelector("#deck-view");
const homeDecksList = document.querySelector("#home .gallery__list");
const flashcardsList = deckView.querySelector(".gallery__list");
const deckTitle = deckView.querySelector(".gallery__title");
const practiceBtn = deckView.querySelector(".gallery__practice-btn");

/**
 * Creates a flashcard element with flip and delete handlers.
 *
 * @param {Object} flashcard - The flashcard to display.
 * @param {string} flashcard._id - The flashcard's server ID.
 * @param {string} flashcard.question - The question text.
 * @param {string} flashcard.answer - The answer text.
 * @param {Object} deck - The deck containing the flashcard.
 * @returns {HTMLElement} The populated flashcard element.
 */
function createFlashcardEl(flashcard, deck) {
  const template = flashcardTemplate.content.cloneNode(true);
  const flashcardEl = template.querySelector(".card");
  const titleEl = template.querySelector(".card__title");
  const flipBtn = template.querySelector(".card__flip-btn");
  const deleteBtn = template.querySelector(".card__delete-btn");
  const editBtn = template.querySelector(".card__edit-btn");
  let showingQuestion = true;

  flashcardEl.classList.add(`card_color_${hexToString(deck.color) || "green"}`);
  titleEl.textContent = flashcard.question;

  flipBtn.addEventListener("click", () => {
    showingQuestion = !showingQuestion;
    titleEl.textContent = showingQuestion
      ? flashcard.question
      : flashcard.answer;
  });
  editBtn.addEventListener("click", () => {
    if (flashcardsList.querySelector(".card__form")) return;

    const formCard = createCardForm(deck, flashcardEl, flashcard);
    flashcardEl.replaceWith(formCard);
    formCard.querySelector('[name="question"]').focus();
  });
  deleteBtn.addEventListener("click", () => {
    deleteCard(flashcard._id)
      .then(() => {
        const flashcardIndex = deck.cards.findIndex(
          (item) => item._id === flashcard._id,
        );

        if (flashcardIndex !== -1) {
          deck.cards.splice(flashcardIndex, 1);
        }

        flashcardEl.remove();

        const deckEl = homeDecksList.querySelector(
          `.card[data-id="${deck._id}"]`,
        );

        if (deckEl) {
          deckEl.querySelector(".card__count").textContent =
            `${deck.cards.length} Cards`;
        }
      })
      .catch((error) => {
        showError(String(error));
      });
  });

  return flashcardEl;
}

/**
 * Displays the deck name and renders its flashcards.
 *
 * @param {Object} deck - The deck to display.
 * @param {string} deck._id - The deck's server ID.
 * @param {string} deck.name - The deck name.
 * @param {string} deck.color - The deck's hexadecimal color.
 * @param {Object[]} deck.cards - The flashcards in the deck.
 * @returns {void}
 */
function renderDeckView(deck) {
  deckTitle.textContent = deck.name;
  flashcardsList.querySelectorAll(".card").forEach((card) => card.remove());
  const newCardItem = flashcardsList.querySelector(".gallery__new-deck-item");

  deck.cards.forEach((flashcard) => {
    flashcardsList.insertBefore(
      createFlashcardEl(flashcard, deck),
      newCardItem,
    );
  });

  const newCardBtn = newCardItem.querySelector(".gallery__new-card-btn");

  newCardBtn.onclick = () => {
    if (flashcardsList.querySelector(".card__form")) return;

    const formCard = createCardForm(deck, newCardItem);
    flashcardsList.insertBefore(formCard, newCardItem);
    formCard.querySelector('[name="question"]').focus();
  };
  practiceBtn.onclick = () => {
    window.location.hash = `#carousel/${deck._id}`;
  };
}
/**
 * Creates a form for adding a flashcard to a deck.
 *
 * @param {Object} deck - The deck receiving the card.
 * @param {HTMLElement} newCardItem - The New Card list item.
 * @param {Object|null} [existingCard=null] - The card to edit, or null to add one.
 * @returns {HTMLElement} The card containing the form.
 */
function createCardForm(deck, newCardItem, existingCard = null) {
  const template = cardFormTemplate.content.cloneNode(true);
  const formCard = template.querySelector(".card");
  const form = formCard.querySelector("form");
  const questionInput = form.elements.question;
  const answerInput = form.elements.answer;
  if (existingCard) {
    questionInput.value = existingCard.question;
    answerInput.value = existingCard.answer;
  }
  const flipBtn = form.querySelector(".card__flip-btn");
  const saveBtn = form.querySelector(".card__save-btn");

  formCard.classList.add(`card_color_${hexToString(deck.color) || "green"}`);
  form.noValidate = true;

  flipBtn.addEventListener("click", () => {
    questionInput.hidden = !questionInput.hidden;
    answerInput.hidden = !answerInput.hidden;
    formCard.classList.toggle("card_showing-answer", questionInput.hidden);
    (questionInput.hidden ? answerInput : questionInput).focus();
  });

  form.addEventListener("submit", (evt) => {
    evt.preventDefault();

    const question = questionInput.value.trim();
    const answer = answerInput.value.trim();

    if (!question || !answer) {
      showError("Please enter both a question and an answer.");
      return;
    }

    saveBtn.disabled = true;

    const request = existingCard
      ? updateCard(existingCard._id, { question, answer })
      : addCard(deck._id, { question, answer });

    request

      .then((flashcard) => {
        if (existingCard) {
          const cardIndex = deck.cards.findIndex(
            (card) => card._id === existingCard._id,
          );

          if (cardIndex !== -1) {
            deck.cards[cardIndex] = flashcard;
          }

          formCard.replaceWith(createFlashcardEl(flashcard, deck));
        } else {
          deck.cards.push(flashcard);
          flashcardsList.insertBefore(
            createFlashcardEl(flashcard, deck),
            newCardItem,
          );
          formCard.remove();
        }
      })
      .catch((error) => {
        showError(String(error));
      })
      .finally(() => {
        saveBtn.disabled = false;
      });
  });

  return formCard;
}
export { renderDeckView };
