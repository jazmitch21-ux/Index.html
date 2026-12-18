"use strict";

const FAVORITES_KEY = "north-star-bakery:favorites:v1";

// Only product IDs are stored; contact information is never saved.
function loadFavorites(products, storageNote) {
  try {
    const saved = JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");
    const validIds = products.map((product) => product.id);
    return Array.isArray(saved)
      ? [...new Set(saved.filter((id) => validIds.includes(id)))]
      : [];
  } catch {
    storageNote.hidden = false;
    return [];
  }
}

function saveFavorites(favorites, storageNote) {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    storageNote.hidden = true;
  } catch {
    storageNote.hidden = false;
  }
}

function renderFavorites(products, favorites, list, status, update = "") {
  const items = products.filter((product) => favorites.includes(product.id));
  for (const product of products) {
    const saved = favorites.includes(product.id);
    product.button.setAttribute("aria-pressed", String(saved));
    product.button.textContent = saved ? "♥ Saved" : "♡ Save favorite";
  }

  const links = items.map((product) => {
    const row = document.createElement("li");
    const link = document.createElement("a");
    link.href = "#" + product.card.id;
    link.textContent = product.name;
    row.append(link);
    return row;
  });
  list.replaceChildren(...links);
  list.hidden = links.length === 0;
  const summary = links.length
    ? `${links.length} saved ${links.length === 1 ? "item" : "items"}.`
    : "No favorites yet.";
  status.textContent = update ? `${update} ${summary}` : summary;
}

function initFavorites() {
  const panel = document.querySelector("#favorites");
  if (!panel) return;
  const list = panel.querySelector("#favorites-list");
  const status = panel.querySelector("#favorites-status");
  const storageNote = panel.querySelector("#favorites-storage-note");
  const products = Array.from(document.querySelectorAll("[data-product-id]"), (card) => {
    const id = card.dataset.productId;
    const name = card.querySelector("h2").textContent;
    if (!card.id) card.id = "product-" + id;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "button favorite-toggle";
    button.setAttribute("aria-label", "Favorite: " + name);
    card.append(button);
    return { id, name, card, button };
  });

  let favorites = loadFavorites(products, storageNote);
  for (const product of products) {
    product.button.addEventListener("click", () => {
      const wasSaved = favorites.includes(product.id);
      favorites = wasSaved
        ? favorites.filter((id) => id !== product.id)
        : [...favorites, product.id];
      saveFavorites(favorites, storageNote);
      renderFavorites(products, favorites, list, status,
        product.name + (wasSaved ? " removed from favorites." : " added to favorites."));
    });
  }
  renderFavorites(products, favorites, list, status);
  panel.hidden = false;
}

const requestRules = {
  name: (field) => field.value.trim() ? "" : "Enter your name.",
  email: (field) => {
    if (!field.value.trim()) return "Enter your email address.";
    return field.validity.typeMismatch ? "Enter an email like name@example.com." : "";
  },
  type: (field) => field.value ? "" : "Choose a request type.",
  details: (field) => {
    const length = field.value.trim().length;
    if (length < 10) return "Enter at least 10 characters about your request.";
    return length > 500 ? "Keep item details to 500 characters or fewer." : "";
  },
  pickup: (field) => field.value ? "" : "Choose a preferred pickup date."
};

function validateField(field, rule) {
  const message = rule(field);
  const feedback = document.getElementById(field.id + "-error");
  feedback.textContent = message;
  feedback.hidden = !message;
  if (message) field.setAttribute("aria-invalid", "true");
  else field.removeAttribute("aria-invalid");
  return !message;
}

function initRequestForm() {
  const form = document.querySelector("#request-form");
  if (!form) return;
  const status = document.querySelector("#form-status");
  const fields = Object.entries(requestRules).map(([id, rule]) => ({
    field: form.elements.namedItem(id), rule
  }));
  form.noValidate = true;
  for (const { field, rule } of fields) {
    field.setAttribute("aria-describedby", field.id + "-error");
    const update = () => {
      status.textContent = "";
      if (field.hasAttribute("aria-invalid")) validateField(field, rule);
    };
    field.addEventListener("input", update);
    field.addEventListener("change", update);
  }
  form.addEventListener("submit", (event) => {
    event.preventDefault(); // A static-site demo never transmits form entries.
    const invalid = fields.filter(({ field, rule }) => !validateField(field, rule));
    if (invalid.length) {
      status.textContent = "Check the highlighted fields and try again.";
      invalid[0].field.focus();
    } else {
      status.textContent = "All fields passed validation. This is a demo; your request was not sent.";
    }
  });
  form.querySelector('button[type="submit"]').disabled = false;
}

initFavorites();
initRequestForm();
