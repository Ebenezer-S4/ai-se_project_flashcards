import { decks, getDeckbyID, fetchedDecks } from "./decks.js";
import { renderCarouselView } from "./carousel.js";
import { hexToString } from "./colors.js";
import { renderDeckView } from "./deck-view.js";
import { disableSubmitBtn, showError } from "./new-deck-view.js";
import { getDecks, deleteDeck } from "./api.js";

const deckTemplate = document.querySelector("#deck-template");
const homeSelection = document.querySelector("#home");
const deckView = document.querySelector("#deck-view");
const carousel = document.querySelector("#carousel");
const notFoundSelection = document.querySelector("#not-found");
const homeDecksList = homeSelection.querySelector(".gallery__list");
const newDeckBtn = homeSelection.querySelector(".gallery__new-card-btn");
const newDeckView = document.querySelector("#new-deck-view");

function saveDecks() {
  localStorage.setItem("flashcards-decks", JSON.stringify(decks));
}

function createDeckEl(deck) {
  const template = deckTemplate.content.cloneNode(true);
  const deckEl = template.querySelector(".card");
  const titleEl = template.querySelector(".card__title");
  const countEl = template.querySelector(".card__count");
  const deleteBtn = template.querySelector(".card__delete-btn");
  const deckLink = template.querySelector(".card__link");

  deckEl.dataset.id = deck._id;
  const colorName = hexToString(deck.color);
  deckEl.classList.add(`card_color_${colorName || "green"}`);
  deckLink.href = `#deck/${deck._id}`;
  titleEl.textContent = deck.name;
  countEl.textContent = `${deck.cards.length} Cards`;

  deleteBtn.addEventListener("click", () => {
    deleteDeck(deck._id)
      .then(() => {
        const deckIndex = fetchedDecks.findIndex(
          (item) => item._id === deck._id,
        );

        if (deckIndex !== -1) {
          fetchedDecks.splice(deckIndex, 1);
        }

        deckEl.remove();
      })
      .catch((error) => {
        showError(String(error));
      });
  });
  return deckEl;
}

function renderDeckEl(deck) {
  homeDecksList.prepend(createDeckEl(deck));
}

function renderHomeView() {
  homeDecksList.querySelectorAll(".card").forEach((card) => card.remove());
  fetchedDecks.forEach(renderDeckEl);
}

function hideViews() {
  [homeSelection, deckView, carousel, notFoundSelection, newDeckView].forEach(
    (view) => {
      view.style.display = "none";
    },
  );
}

function router() {
  const hash = window.location.hash;

  hideViews();

  const isAboutPage = hash === "#about";
  document.querySelector("#about").hidden = !isAboutPage;

  if (isAboutPage) return;
  if (hash === "#new-deck-view" || hash === "#new-deck") {
    newDeckView.hidden = false;
    newDeckView.style.display = "block";
    disableSubmitBtn();
    return;
  }

  if (hash === "#home" || hash === "" || hash === "#") {
    renderHomeView();
    homeSelection.style.display = "flex";
    return;
  }

  if (hash.startsWith("#deck/")) {
    const deck = getDeckbyID(hash.slice("#deck/".length));

    if (deck) {
      renderDeckView(deck);
      deckView.style.display = "block";
      return;
    }
  } else if (hash.startsWith("#carousel/")) {
    const deck = getDeckbyID(hash.slice("#carousel/".length));

    if (deck) {
      renderCarouselView(deck);
      carousel.style.display = "flex";
      return;
    }
  }

  notFoundSelection.style.display = "block";
}

newDeckBtn.addEventListener("click", () => {
  window.location.hash = "#new-deck-view";
});

document.addEventListener("DOMContentLoaded", () => {
  getDecks()
    .then((decks) => {
      fetchedDecks.push(...decks);
    })
    .catch((error) => {
      showError(String(error));
    })
    .finally(() => {
      router();
    });
});

window.addEventListener("hashchange", router);
