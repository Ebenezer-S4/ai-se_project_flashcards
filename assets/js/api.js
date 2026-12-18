const baseUrl = "https://se-flashcards-api.en.tripleten-services.com/v1";

const headers = {
  "Content-Type": "application/json",
  Authorization: "01a27789-b330-7632-9b26-4e9a160691bc",
};

/**
 * Parses a successful API response or rejects a failed response.
 *
 * @param {Response} res - The response returned by fetch.
 * @returns {Promise<*>} A promise resolving to the parsed JSON data.
 */

function processResponse(res) {
  if (!res.ok) {
    return Promise.reject("Error: " + res.status);
  }

  return res.json();
}

/**
 * Fetches all decks belonging to the authenticated user.
 *
 * @returns {Promise<Object[]>} A promise resolving to the decks array.
 */
export function getDecks() {
  return fetch(`${baseUrl}/decks`, { headers }).then(processResponse);
}

/**
 * Deletes a deck from the server.
 *
 * @param {string} deckId - The server ID of the deck to delete.
 * @returns {Promise<*>} A promise resolving to the server's response data.
 */
export function deleteDeck(deckId) {
  return fetch(`${baseUrl}/decks/${deckId}`, {
    method: "DELETE",
    headers,
  }).then(processResponse);
}

/**
 * Creates a deck on the server.
 *
 * @param {Object} deckData - The new deck data.
 * @param {string} deckData.name - The deck name.
 * @param {string} deckData.color - The deck's hexadecimal color.
 * @param {Object[]} deckData.cards - The flashcards to include.
 * @param {string} deckData.cards[].question - A card's question.
 * @param {string} deckData.cards[].answer - A card's answer.
 * @returns {Promise<Object>} A promise resolving to the saved deck.
 */
export function addDeck({ name, color, cards }) {
  return fetch(`${baseUrl}/decks`, {
    method: "POST",
    headers,
    body: JSON.stringify({ name, color, cards }),
  }).then(processResponse);
}

/**
 * Deletes a flashcard from the server.
 *
 * @param {string} cardId - The server ID of the card to delete.
 * @returns {Promise<*>} A promise resolving to the server's response data.
 */
export function deleteCard(cardId) {
  return fetch(`${baseUrl}/cards/${cardId}`, {
    method: "DELETE",
    headers,
  }).then(processResponse);
}

/**
 * Adds a flashcard to a deck on the server.
 *
 * @param {string} deckId - The deck's server ID.
 * @param {Object} cardData - The new flashcard data.
 * @param {string} cardData.question - The question text.
 * @param {string} cardData.answer - The answer text.
 * @returns {Promise<Object>} A promise resolving to the saved card.
 */
export function addCard(deckId, { question, answer }) {
  return fetch(`${baseUrl}/cards/${deckId}`, {
    method: "POST",
    headers,
    body: JSON.stringify({ question, answer }),
  }).then(processResponse);
}

/**
 * Updates a flashcard on the server.
 *
 * @param {string} cardId - The card's server ID.
 * @param {Object} cardData - The updated flashcard data.
 * @param {string} cardData.question - The updated question.
 * @param {string} cardData.answer - The updated answer.
 * @returns {Promise<Object>} A promise resolving to the updated card.
 */
export function updateCard(cardId, { question, answer }) {
  return fetch(`${baseUrl}/cards/${cardId}`, {
    method: "PUT",
    headers,
    body: JSON.stringify({ question, answer }),
  }).then(processResponse);
}
