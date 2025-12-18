const tours = [
  {
    image: "/touring page/free-nature-images.jpg",
    text: "gants mod",
  },
  {
    image: "/touring page/iStock_000006241707_Large.jpg",
    text: "hoyr mod",
  },
  {
    image: "/touring page/istockphoto-176771581-612x612.jpg",
    text: "gurvan mod",
  },
  {
    image: "/touring page/four-trees-5772163.webp",
    text: "durvun mod",
  },
  {
    image: "/touring page/3486089-the-five-trees.jpg",
    text: "tavan mod",
  },
  {
    image: "/touring page/6nmod.jpg",
    text: "zurgaan mod",
  },
];

const tourBasket = [];
const includesContainer = document.getElementById("includes");

function renderTours() {
  includesContainer.innerHTML = "";

  tours.forEach((tour) => {
    const tourDiv = document.createElement("div");
    tourDiv.classList.add("div");
    const img = document.createElement("img");
    img.src = tour.image;
    img.classList.add("image");
    img.alt = tour.text;
    const text = document.createElement("p");
    text.classList.add("textT");
    text.textContent = tour.text;
    const button = document.createElement("button");
    button.classList.add("action");
    button.textContent = "not interested";

    button.addEventListener("click", function () {
      tourBasket.push(tourDiv.cloneNode(true));
      tourDiv.classList.add("noneDisplay");
      if (tourBasket.length === tours.length) {
        refreshButton.classList.remove("noneDisplay");
      }
    });

    tourDiv.appendChild(img);
    tourDiv.appendChild(text);
    tourDiv.appendChild(button);
    includesContainer.appendChild(tourDiv);
  });
}
function refreshTours() {
  tourBasket.length = 0;
  renderTours();
}
renderTours();
function showtourBasket() {
  return tourBasket;
}
const isAddedTasks = () => {
  const refreshButton = document.getElementById("refreshButton");
  refreshButton.classList.add("noneDisplay");
  renderTours();
};
