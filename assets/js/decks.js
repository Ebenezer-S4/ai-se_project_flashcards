const fetchedDecks = [];

/**
 * Finds a fetched deck by its server ID.
 *
 * @param {string} deckId - The ID of the deck to find.
 * @returns {Object|undefined} The matching deck, or undefined if not found.
 */

function getDeckbyID(deckId) {
  return fetchedDecks.find((deck) => String(deck._id) === String(deckId));
}

export { getDeckbyID, fetchedDecks };
