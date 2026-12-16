const baseUrl = "https://se-flashcards-api.en.tripleten-services.com/v1";

const headers = {
  "Content-Type": "application/json",
  Authorization: "01a27789-b330-7632-9b26-4e9a160691bc",
};

function processResponse(res) {
  if (!res.ok) {
    return Promise.reject("Error: " + res.status);
  }

  return res.json();
}

export function getDecks() {
  return fetch(`${baseUrl}/decks`, { headers }).then(processResponse);
}

export function deleteDeck(deckId) {
  return fetch(`${baseUrl}/decks/${deckId}`, {
    method: "DELETE",
    headers,
  }).then(processResponse);
}

export function addDeck({ name, color, cards }) {
  return fetch(`${baseUrl}/decks`, {
    method: "POST",
    headers,
    body: JSON.stringify({ name, color, cards }),
  }).then(processResponse);
}
