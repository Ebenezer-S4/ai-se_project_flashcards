const fetchedDecks = [];

function getDeckbyID(deckId) {
  return fetchedDecks.find((deck) => String(deck._id) === String(deckId));
}

export { getDeckbyID, fetchedDecks };
