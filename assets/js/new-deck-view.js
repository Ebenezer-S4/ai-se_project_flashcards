import { decks } from "./decks.js";

const form = document.querySelector("#new-deck-form");
const submitBtn = form.querySelector('button[type="submit"]');
const textarea = form.querySelector("textarea");

export function disableSubmitBtn() {
  submitBtn.disabled = false;
}

form.addEventListener("submit", (evt) => {
  evt.preventDefault();

  const values = Object.fromEntries(new FormData(form));
  const jsonData = JSON.parse(values["deck-json"]);

  const color = normalizeColor(values.color);
  const name = jsonData.name;
  const id = `${slugify(name)}-${Date.now()}`;

  decks.push({
    id,
    color,
    name,
    cards: jsonData.cards,
  });

  window.location.hash = "deck/" + id;
});

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function normalizeColor(color) {
  if (!color) return "#64d583";

  const hex = color.replace(/^#/, "");

  if (!/^[0-9a-fA-F]{6}$/.test(hex)) {
    return "#64d583";
  }

  return "#" + hex.toLowerCase();
}
