/*
  COSC 219 — Lab 10 · main.js
  Keep the Bootstrap page from Lab 9. Only the data source changes.
*/

// import withState from ./api.js
import { withState } from './api.js';



/* Collect the four state panels, as in Lab 9. */
const panels = {
  loading: document.getElementById("state-loading"),
  error: document.getElementById("state-error"),
  empty: document.getElementById("state-empty"),
  loaded: document.getElementById("state-loaded")
};


/* show(state) — toggle d-none so exactly one panel is visible. */
function show(state) {
  for (const key in panels) {
    panels[key].classList.toggle("d-none", key !== state);
  }
}


/* card(trail) — one .col holding a .card.
   The name and the description go in with textContent. The data now comes
   from a file over HTTP, so this matters more, not less. */
function card(trail) {
  const col = document.createElement("div");
  col.className = "col";
  col.innerHTML = `
    <div class="card">
      <div class="card-body">
         <h2 class="card-title h5"></h2>
         <p class="card-text"></p>
      </div>
    </div>
  `;
  col.querySelector(".card-title").textContent = trail.name;
  col.querySelector(".card-text").textContent = `${trail.km} km · ${trail.rating}`;
  return col;
}


/* load(url) — hand withState the four handlers:

     onLoading  show the spinner
     onLoaded   fill the grid, show it
     onEmpty    show the empty message
     onError    put the message in the alert, show it

   Then wire the Load button and call load("data/trails.json") once.

   Test it against all four files by changing the url:
     data/trails.json  data/empty.json  data/nope.json  data/broken.json
*/
function load(url) {
  return withState(url, {
    onLoading: () => show("loading"),
    onLoaded: (trails) => {
      const grid = panels.loaded;
      grid.innerHTML = "";
      for (const trail of trails) {
        grid.appendChild(card(trail));
      }
      show("loaded");
    },
    onEmpty: () => show("empty"),
    onError: (message) => {
      document.getElementById("error-message").textContent = message;
      show("error");
    }
  });
}
document.getElementById("load").addEventListener("click", () => load("data/trails.json"));
  load("data/trails.json");
