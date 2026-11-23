/* BookVerse storefront
 * Everything below runs in the browser. Prices, ratings and the catalogue are
 * sample data; checkout, accounts and newsletter sign-up are demonstrations.
 */

// Add or edit books here. A book can belong to more than one category.
const BOOKS = [
  {
    id: "atomic-habits",
    title: "Atomic Habits",
    author: "James Clear",
    price: 549,
    original: 799,
    rating: 4.9,
    image: "assets/covers/atomic-habits.jpg",
    categories: ["self-development"],
    featured: true,
    color: "#eee9de",
    description:
      "A practical guide to building better habits, breaking unhelpful ones, and finding remarkable results in the smallest daily changes.",
  },
  {
    id: "alchemist",
    title: "The Alchemist",
    author: "Paulo Coelho",
    price: 349,
    original: 699,
    rating: 4.8,
    image: "assets/covers/alchemist.jpg",
    categories: ["fiction", "self-development"],
    featured: true,
    color: "#f5e8dc",
    description:
      "A beautiful, timeless fable about following your dreams, listening to your heart, and discovering the treasures along the way.",
  },
  {
    id: "harry-potter",
    title: "Harry Potter and the Philosopher's Stone",
    author: "J.K. Rowling",
    price: 499,
    original: 699,
    rating: 4.9,
    image: "assets/covers/harry-potter.jpg",
    categories: ["fantasy", "fiction"],
    featured: true,
    color: "#e9e8e9",
    description:
      "Step into the magical world of Hogwarts, where an extraordinary adventure begins for a young boy who discovers he is a wizard.",
  },
  {
    id: "psychology-money",
    title: "The Psychology of Money",
    author: "Morgan Housel",
    price: 399,
    original: 599,
    rating: 4.8,
    image: "assets/covers/psychology-money.jpg",
    categories: ["self-development"],
    featured: true,
    color: "#e9eee8",
    description:
      "A thoughtful collection of stories exploring the surprising ways our behaviour shapes how we save, spend, and think about money.",
  },
  {
    id: "rich-dad",
    title: "Rich Dad Poor Dad",
    author: "Robert Kiyosaki",
    price: 349,
    original: 599,
    rating: 4.7,
    image: "assets/covers/rich-dad.jpg",
    categories: ["self-development"],
    featured: true,
    color: "#f0e8e2",
    description:
      "An introduction to personal finance and the different ways people think about earning, investing, and building financial independence.",
  },
  {
    id: "ikigai",
    title: "Ikigai",
    author: "Héctor García & Francesc Miralles",
    price: 349,
    original: 599,
    rating: 4.8,
    image: "assets/covers/ikigai.jpg",
    categories: ["self-development"],
    featured: true,
    color: "#eeeae3",
    description:
      "Discover the Japanese concept of ikigai, a gentle invitation to find purpose, happiness, and meaning in everyday life.",
  },
  {
    id: "midnight-library",
    title: "The Midnight Library",
    author: "Matt Haig",
    price: 449,
    original: 699,
    rating: 4.8,
    image: "assets/covers/midnight-library.jpg",
    categories: ["fiction", "fantasy"],
    bestseller: true,
    color: "#e8e9ed",
    description:
      "Between life and death lies a library of possible lives. An imaginative story about regrets, choices, and what makes a life worth living.",
  },
  {
    id: "silent-patient",
    title: "The Silent Patient",
    author: "Alex Michaelides",
    price: 399,
    original: 699,
    rating: 4.8,
    image: "assets/covers/silent-patient.jpg",
    categories: ["mystery-thriller", "fiction"],
    bestseller: true,
    color: "#eee9e5",
    description:
      "A gripping psychological mystery about a woman who stops speaking and the therapist determined to uncover her story.",
  },
  {
    id: "evelyn-hugo",
    title: "The Seven Husbands of Evelyn Hugo",
    author: "Taylor Jenkins Reid",
    price: 449,
    original: 699,
    rating: 4.9,
    image: "assets/covers/evelyn-hugo.jpg",
    categories: ["fiction", "romance"],
    bestseller: true,
    color: "#e7ede6",
    description:
      "A reclusive Hollywood icon finally tells the truth about her glamorous and scandalous life in this unforgettable story of ambition and love.",
  },
  {
    id: "dune",
    title: "Dune",
    author: "Frank Herbert",
    price: 499,
    original: 799,
    rating: 4.8,
    image: "assets/covers/dune.jpg",
    categories: ["science-fiction", "fiction"],
    bestseller: true,
    color: "#f3e6d9",
    description:
      "An epic story of politics, prophecy, and survival on the desert planet Arrakis, where the most valuable substance in the universe is found.",
  },
  {
    id: "pride-prejudice",
    title: "Pride and Prejudice",
    author: "Jane Austen",
    price: 299,
    original: 499,
    rating: 4.8,
    image: "assets/covers/pride-prejudice.jpg",
    categories: ["romance", "fiction"],
    color: "#f0e6de",
    description:
      "A sparkling classic about first impressions, family, and love, following the spirited Elizabeth Bennet and the enigmatic Mr Darcy.",
  },
  {
    id: "clean-code",
    title: "Clean Code",
    author: "Robert C. Martin",
    price: 649,
    original: 999,
    rating: 4.7,
    image: "assets/covers/clean-code.jpg",
    categories: ["technology-programming"],
    color: "#e7eaeb",
    description:
      "A practical handbook for software developers who want to write more readable, maintainable, and thoughtfully crafted code.",
  },
  {
    id: "sapiens",
    title: "Sapiens",
    author: "Yuval Noah Harari",
    price: 499,
    original: 799,
    rating: 4.8,
    image: "assets/covers/sapiens.jpg",
    categories: ["history-biography"],
    color: "#f2ece4",
    description:
      "An expansive look at the history of humankind, from the emergence of Homo sapiens to the world we have created today.",
  },
  {
    id: "hobbit",
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    price: 429,
    original: 699,
    rating: 4.9,
    image: "assets/covers/hobbit.jpg",
    categories: ["fantasy", "fiction"],
    color: "#e8e8df",
    description:
      "Join Bilbo Baggins on an unexpected journey filled with friendship, courage, riddles, and a dragon guarding a mountain of treasure.",
  },
  {
    id: "shining",
    title: "The Shining",
    author: "Stephen King",
    price: 399,
    original: 699,
    rating: 4.8,
    image: "assets/covers/shining.jpg",
    categories: ["mystery-thriller", "fiction"],
    color: "#e9e6e3",
    description:
      "An atmospheric tale of a family spending a winter at an isolated hotel, where dark forces and buried fears begin to surface.",
  },
  {
    id: "educated",
    title: "Educated",
    author: "Tara Westover",
    price: 449,
    original: 799,
    rating: 4.8,
    image: "assets/covers/educated.jpg",
    categories: ["history-biography"],
    color: "#f3e9de",
    description:
      "A moving memoir about a young woman's pursuit of education and the transformative power of knowledge and self-invention.",
  },
  {
    id: "book-thief",
    title: "The Book Thief",
    author: "Markus Zusak",
    price: 399,
    original: 699,
    rating: 4.9,
    image: "assets/covers/book-thief.jpg",
    categories: ["fiction"],
    color: "#ebe8e2",
    description:
      "A moving work of historical fiction about a young girl, stolen books, and the power of words in wartime Germany.",
  },
  {
    id: "project-hail-mary",
    title: "Project Hail Mary",
    author: "Andy Weir",
    price: 499,
    original: 899,
    rating: 4.9,
    image: "assets/covers/project-hail-mary.jpg",
    categories: ["science-fiction", "fiction"],
    color: "#eae9df",
    description:
      "A lone astronaut wakes up far from home with a mystery to solve and a mission that may determine the fate of humanity.",
  },
];

const CATEGORY_NAMES = {
  fiction: "Fiction",
  "science-fiction": "Science Fiction",
  "mystery-thriller": "Mystery & Thriller",
  romance: "Romance",
  fantasy: "Fantasy",
  "technology-programming": "Technology & Programming",
  "self-development": "Self-Development",
  "history-biography": "History & Biography",
};
const CART_KEY = "bookverse-cart-v1";
const WISHLIST_KEY = "bookverse-wishlist-v1";
const FREE_DELIVERY_THRESHOLD = 1000; // Free delivery on orders over ₹999.
const DELIVERY_FEE = 59;
const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const state = {
  category: "all",
  query: "",
  author: "",
  offersOnly: false,
  savedOnly: false,
  showAll: false,
};
const productGrid = document.querySelector("#product-grid");
const bestsellerGrid = document.querySelector("#bestseller-grid");
const cartDialog = document.querySelector("#cart-dialog");
const detailsDialog = document.querySelector("#details-dialog");
const accountDialog = document.querySelector("#account-dialog");
const checkoutDialog = document.querySelector("#checkout-dialog");
const helpDialog = document.querySelector("#help-dialog");
const creditsDialog = document.querySelector("#credits-dialog");
const searchInputs = [
  ...document.querySelectorAll('.search-form input[type="search"]'),
];
const menuToggle = document.querySelector("#menu-toggle");
const mobileMenu = document.querySelector("#mobile-menu");
let toastTimer;

// Protect text inserted in HTML, even if the catalogue is later edited.
function escapeHTML(value) {
  return String(value).replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[character],
  );
}
function icon(name) {
  return `<svg class="icon" aria-hidden="true"><use href="#icon-${name}"></use></svg>`;
}
function money(value) {
  return currency.format(value);
}
function discount(book) {
  return Math.round((1 - book.price / book.original) * 100);
}
function findBook(id) {
  return BOOKS.find((book) => book.id === id);
}

// Local storage makes the cart and saved books survive a refresh. If storage is
// unavailable (for example, in private browsing), the store still works in memory.
function readStorage(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}
function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* The current session can continue without persistence. */
  }
}
function loadCart() {
  const stored = readStorage(CART_KEY, {});
  const safeCart = {};
  if (stored && typeof stored === "object" && !Array.isArray(stored)) {
    Object.entries(stored).forEach(([id, quantity]) => {
      if (findBook(id) && Number.isInteger(quantity) && quantity > 0)
        safeCart[id] = Math.min(quantity, 99);
    });
  }
  return safeCart;
}
let cart = loadCart();
const savedWishList = readStorage(WISHLIST_KEY, []);
let wishlist = new Set(
  Array.isArray(savedWishList)
    ? savedWishList.filter((id) => findBook(id))
    : [],
);

function saveCart() {
  saveStorage(CART_KEY, cart);
}
function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 2600);
}
function ratingMarkup(book) {
  return `<div class="rating" role="img" aria-label="Sample rating: ${book.rating} out of 5 stars"><span class="stars" aria-hidden="true">★★★★★</span><span aria-hidden="true">${book.rating.toFixed(1)}</span></div>`;
}
function bookCard(book) {
  const isSaved = wishlist.has(book.id);
  const title = escapeHTML(book.title);
  return `
    <article class="book-card">
      <div class="book-visual" style="--book-bg: ${book.color}">
        <span class="discount-badge">${discount(book)}% OFF</span>
        <button type="button" class="wishlist-button" data-wishlist="${book.id}" aria-pressed="${isSaved}" aria-label="${isSaved ? "Remove" : "Save"} ${title} ${isSaved ? "from" : "to"} your reading list">${icon("heart")}</button>
        <button type="button" class="book-cover-button" data-details="${book.id}" aria-label="View details for ${title}">
          <img src="${book.image}" alt="Cover of ${title}" loading="lazy">
        </button>
      </div>
      <div class="book-info">
        ${ratingMarkup(book)}
        <h3><button type="button" data-details="${book.id}">${title}</button></h3>
        <p class="book-author">by ${escapeHTML(book.author)}</p>
        <div class="price-line"><strong>${money(book.price)}</strong><del>${money(book.original)}</del></div>
        <button type="button" class="add-button" data-add="${book.id}" aria-label="Add to Cart: ${title}">${icon("bag")} Add to Cart</button>
        <button type="button" class="detail-button" data-details="${book.id}">View Details<span class="sr-only"> for ${title}</span></button>
      </div>
    </article>`;
}
function bestsellerCard(book) {
  const title = escapeHTML(book.title);
  return `
    <article class="bestseller-card">
      <button type="button" class="bestseller-cover" data-details="${book.id}" style="--book-bg: ${book.color}" aria-label="View details for ${title}"><img src="${book.image}" alt="Cover of ${title}" loading="lazy"></button>
      <div class="bestseller-info">
        ${ratingMarkup(book)}
        <h3><button type="button" data-details="${book.id}">${title}</button></h3>
        <p class="book-author">by ${escapeHTML(book.author)}</p>
        <div class="price-line"><strong>${money(book.price)}</strong><del>${money(book.original)}</del></div>
        <button type="button" class="best-add" data-add="${book.id}" aria-label="Add to Cart: ${title}">${icon("plus")} Add to Cart</button>
      </div>
    </article>`;
}

// Ignore accents and punctuation so searches like "Hector Garcia" and
// "JK Rowling" still find the corresponding authors.
function normalizeSearch(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}
function matchingBooks() {
  const query = normalizeSearch(state.query);
  let books = BOOKS.filter((book) => {
    const searchText = normalizeSearch(
      `${book.title} ${book.author} ${book.categories.map((category) => CATEGORY_NAMES[category]).join(" ")}`,
    );
    const compactText = searchText.replace(/\s+/g, "");
    const matchesSearch =
      !query ||
      query
        .split(/\s+/)
        .every(
          (word) => searchText.includes(word) || compactText.includes(word),
        );
    return (
      matchesSearch &&
      (state.category === "all" || book.categories.includes(state.category)) &&
      (!state.author ||
        book.author
          .toLocaleLowerCase()
          .includes(state.author.toLocaleLowerCase())) &&
      (!state.offersOnly || discount(book) >= 30) &&
      (!state.savedOnly || wishlist.has(book.id))
    );
  });
  if (state.offersOnly) books = books.sort((a, b) => discount(b) - discount(a));
  if (
    !state.showAll &&
    !state.query &&
    state.category === "all" &&
    !state.author &&
    !state.offersOnly
  ) {
    books = books.filter((book) => book.featured);
  }
  return books;
}
function renderBooks() {
  const books = matchingBooks();
  const title = document.querySelector("#featured-title");
  const subtitle = document.querySelector("#featured-subtitle");
  const resultCount = document.querySelector("#result-count");
  const viewAll = document.querySelector("#view-all-books");

  if (state.query) {
    title.textContent = "Search results.";
    subtitle.textContent = `A little something for “${state.query}”.`;
  } else if (state.author) {
    title.textContent = `Books by ${state.author}.`;
    subtitle.textContent =
      "Explore this author's stories in our sample collection.";
  } else if (state.offersOnly) {
    title.textContent = "Books on offer.";
    subtitle.textContent = "A few good stories, at even better prices.";
  } else if (state.savedOnly) {
    title.textContent = "Your reading list.";
    subtitle.textContent = "All the stories you have saved for another day.";
  } else if (state.category !== "all") {
    title.textContent = `${CATEGORY_NAMES[state.category]}.`;
    subtitle.textContent = "Find your next favourite in this collection.";
  } else {
    title.innerHTML = 'Featured books<span class="period">.</span>';
    subtitle.textContent = state.showAll
      ? "A little something for every kind of reader."
      : "The kind of books you'll want to tell everyone about.";
  }

  const defaultPicks =
    !state.showAll &&
    !state.query &&
    state.category === "all" &&
    !state.author &&
    !state.offersOnly &&
    !state.savedOnly;
  resultCount.textContent = `Showing ${books.length} ${defaultPicks ? "handpicked " : ""}${books.length === 1 ? "book" : "books"}`;
  const expandedAll =
    state.showAll &&
    !state.query &&
    state.category === "all" &&
    !state.author &&
    !state.offersOnly &&
    !state.savedOnly;
  viewAll.innerHTML = `${expandedAll ? "Back to featured" : "View all books"} ${icon("arrow")}`;

  document.querySelectorAll(".filter-chip").forEach((button) => {
    const active =
      !state.query &&
      !state.author &&
      !state.offersOnly &&
      (state.savedOnly
        ? button.dataset.filter === "saved"
        : button.dataset.filter === state.category);
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  const emptyTitle = state.savedOnly
    ? "Your reading list is empty."
    : "No books found, just yet.";
  const emptyMessage = state.savedOnly
    ? "Tap the heart on a book to save it here for later."
    : "Try another title, author, or category.";
  productGrid.innerHTML = books.length
    ? books.map(bookCard).join("")
    : `
    <div class="empty-results"><h3>${emptyTitle}</h3><p>${emptyMessage}</p><button type="button" class="button button-outline" data-clear-filters>See all featured books</button></div>`;
}
function renderBestsellers() {
  bestsellerGrid.innerHTML = BOOKS.filter((book) => book.bestseller)
    .map(bestsellerCard)
    .join("");
}
function resetCollection(showAll = false) {
  state.category = "all";
  state.query = "";
  state.author = "";
  state.offersOnly = false;
  state.savedOnly = false;
  state.showAll = showAll;
  searchInputs.forEach((input) => {
    input.value = "";
  });
  renderBooks();
}
function scrollToFeatured() {
  document.querySelector("#featured").scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth",
  });
}
function chooseCategory(category) {
  if (category === "saved") {
    resetCollection(false);
    state.savedOnly = true;
    state.showAll = true;
    renderBooks();
    scrollToFeatured();
    return;
  }
  if (!CATEGORY_NAMES[category] && category !== "all") return;
  resetCollection(false);
  state.category = category;
  state.showAll = category !== "all";
  renderBooks();
  scrollToFeatured();
}
function closeMobileMenu() {
  mobileMenu.hidden = true;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open menu");
  menuToggle.innerHTML = icon("menu");
}

// Native dialogs provide modal semantics, focus handling, and Escape-to-close.
function openDialog(dialog) {
  closeMobileMenu();
  if (!dialog.open) dialog.showModal();
  document.body.classList.add("dialog-open");
}
document.querySelectorAll("dialog").forEach((dialog) => {
  dialog.addEventListener("close", () => {
    if (!document.querySelector("dialog[open]"))
      document.body.classList.remove("dialog-open");
  });
  // A click on the backdrop has the dialog itself as its target.
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
});

// The cart stores quantities by book ID, and derives its totals on every update.
function cartCount() {
  return Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
}
function cartSubtotal() {
  return Object.entries(cart).reduce(
    (sum, [id, quantity]) => sum + findBook(id).price * quantity,
    0,
  );
}
function deliveryFor(subtotal) {
  return subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD
    ? 0
    : DELIVERY_FEE;
}
function renderCart() {
  const count = cartCount();
  const subtotal = cartSubtotal();
  const shipping = deliveryFor(subtotal);
  const cartItems = document.querySelector("#cart-items");
  const cartFooter = document.querySelector("#cart-footer");

  document.querySelectorAll(".cart-count").forEach((element) => {
    element.textContent = count > 99 ? "99+" : count;
  });
  document
    .querySelectorAll("[data-open-cart]")
    .forEach((button) =>
      button.setAttribute(
        "aria-label",
        `Shopping cart, ${count} ${count === 1 ? "item" : "items"}`,
      ),
    );
  document.querySelector("#cart-title-count").textContent = `(${count})`;
  cartFooter.hidden = count === 0;

  if (count === 0) {
    cartItems.innerHTML = `<div class="empty-cart"><span class="empty-cart-icon">${icon("book")}</span><h3>Your cart is waiting.</h3><p>Fill it with the stories you've been dreaming about.</p><button type="button" class="button button-primary" data-close-dialog>Explore Books ${icon("arrow")}</button></div>`;
    return;
  }

  cartItems.innerHTML = Object.entries(cart)
    .map(([id, quantity]) => {
      const book = findBook(id);
      const title = escapeHTML(book.title);
      return `<article class="cart-item">
      <div class="cart-item-image"><img src="${book.image}" alt="Cover of ${title}"></div>
      <div class="cart-item-main"><div class="cart-item-top"><div><h3>${title}</h3><p class="cart-item-author">by ${escapeHTML(book.author)}</p></div><button type="button" class="cart-remove" data-remove="${id}" aria-label="Remove ${title} from cart">Remove</button></div>
        <div class="cart-item-bottom"><div class="quantity-control"><button type="button" data-quantity="-1" data-id="${id}" aria-label="Decrease quantity of ${title}">${icon("minus")}</button><span aria-label="Quantity ${quantity}">${quantity}</span><button type="button" data-quantity="1" data-id="${id}" aria-label="Increase quantity of ${title}">${icon("plus")}</button></div><strong class="cart-item-price">${money(book.price * quantity)}</strong></div>
      </div></article>`;
    })
    .join("");
  document.querySelector("#cart-subtotal").textContent = money(subtotal);
  document.querySelector("#cart-shipping").textContent = shipping
    ? money(shipping)
    : "Free";
  document.querySelector("#cart-total").textContent = money(
    subtotal + shipping,
  );
  document.querySelector("#delivery-message").textContent = shipping
    ? `Add ${money(FREE_DELIVERY_THRESHOLD - subtotal)} more for free delivery.`
    : "Lovely! You've unlocked free delivery.";
  document.querySelector("#delivery-progress").style.width =
    `${Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100)}%`;
}
function addToCart(id) {
  const book = findBook(id);
  if (!book) return;
  if ((cart[id] || 0) >= 99) {
    showToast("You've reached the quantity limit for this book.");
    return;
  }
  cart[id] = (cart[id] || 0) + 1;
  saveCart();
  renderCart();
  if (detailsDialog.open) detailsDialog.close();
  openDialog(cartDialog);
}
function changeQuantity(id, change) {
  if (!cart[id]) return;
  const next = cart[id] + change;
  if (next > 99) {
    showToast("You've reached the quantity limit for this book.");
    return;
  }
  if (next <= 0) delete cart[id];
  else cart[id] = next;
  saveCart();
  renderCart();
  const replacement = document.querySelector(
    `[data-quantity="${change}"][data-id="${id}"]`,
  );
  if (replacement) replacement.focus();
  else cartDialog.querySelector(".dialog-close").focus();
}
function showDetails(id) {
  const book = findBook(id);
  if (!book) return;
  const title = escapeHTML(book.title);
  document.querySelector("#details-content").innerHTML = `
    <div class="detail-layout"><div class="detail-visual" style="--book-bg: ${book.color}"><img src="${book.image}" alt="Cover of ${title}"></div>
    <div class="detail-copy"><p class="eyebrow"><span>✦</span> A BOOKVERSE PICK</p><h2 id="details-title">${title}</h2><p class="detail-byline">by ${escapeHTML(book.author)}</p>${ratingMarkup(book)}<p class="detail-description">${escapeHTML(book.description)}</p><div class="price-line"><strong>${money(book.price)}</strong><del>${money(book.original)}</del><span class="author-count">${discount(book)}% off</span></div><button type="button" class="button button-primary" data-add="${id}">${icon("bag")} Add to Cart</button></div></div>`;
  openDialog(detailsDialog);
}

// Event delegation also handles cards created after a filter or search.
document.addEventListener("click", (event) => {
  const target = event.target.closest("button, a");
  if (!target) return;

  if (target.hasAttribute("data-open-cart")) {
    renderCart();
    openDialog(cartDialog);
    return;
  }
  if (target.hasAttribute("data-open-account")) {
    openDialog(accountDialog);
    return;
  }
  if (target.hasAttribute("data-open-credits")) {
    openDialog(creditsDialog);
    return;
  }
  if (target.hasAttribute("data-close-dialog")) {
    target.closest("dialog")?.close();
    return;
  }
  if (target.dataset.details) {
    showDetails(target.dataset.details);
    return;
  }
  if (target.dataset.add) {
    addToCart(target.dataset.add);
    return;
  }
  if (target.dataset.remove) {
    delete cart[target.dataset.remove];
    saveCart();
    renderCart();
    cartDialog.querySelector(".dialog-close").focus();
    return;
  }
  if (target.dataset.quantity) {
    changeQuantity(target.dataset.id, Number(target.dataset.quantity));
    return;
  }
  if (target.dataset.wishlist) {
    const id = target.dataset.wishlist;
    const saved = wishlist.has(id);
    saved ? wishlist.delete(id) : wishlist.add(id);
    saveStorage(WISHLIST_KEY, [...wishlist]);
    renderBooks();
    const savedButton = document.querySelector(`[data-wishlist="${id}"]`);
    if (savedButton) savedButton.focus();
    else document.querySelector('[data-filter="saved"]').focus();
    showToast(
      saved ? "Removed from your reading list." : "Saved to your reading list.",
    );
    return;
  }
  if (target.dataset.category) {
    chooseCategory(target.dataset.category);
    return;
  }
  if (target.dataset.filter) {
    chooseCategory(target.dataset.filter);
    return;
  }
  if (target.dataset.author) {
    resetCollection();
    state.author = target.dataset.author;
    state.showAll = true;
    renderBooks();
    scrollToFeatured();
    return;
  }
  if (
    target.hasAttribute("data-clear-filters") ||
    target.hasAttribute("data-reset-featured")
  ) {
    event.preventDefault();
    resetCollection(false);
    scrollToFeatured();
    return;
  }
  if (target.hasAttribute("data-show-all")) {
    event.preventDefault();
    const alreadyExpanded =
      target.id === "view-all-books" &&
      state.showAll &&
      state.category === "all" &&
      !state.query &&
      !state.author &&
      !state.offersOnly &&
      !state.savedOnly;
    resetCollection(!alreadyExpanded);
    scrollToFeatured();
    return;
  }
  if (target.hasAttribute("data-show-offers")) {
    event.preventDefault();
    resetCollection();
    state.offersOnly = true;
    state.showAll = true;
    renderBooks();
    scrollToFeatured();
    return;
  }
  if (target.dataset.help) {
    const help = {
      shipping: [
        "Shipping & delivery",
        "In this demo, delivery is ₹59 on orders below ₹1,000 and free on orders of ₹1,000 or more. No actual orders are shipped.",
      ],
      returns: [
        "Returns & refunds",
        "BookVerse is a demonstration storefront, so orders and returns are not processed. A real shop would add its returns policy here.",
      ],
      orders: [
        "Track an order",
        "This is a demo store and no orders are placed. Order tracking can be connected when a real checkout is added.",
      ],
      faq: [
        "Frequently asked questions",
        "Explore the sample catalogue, save books, and try the cart. Payments, accounts, and newsletter subscriptions are not connected to a server.",
      ],
    }[target.dataset.help];
    if (help) {
      document.querySelector("#help-title").textContent = help[0];
      document.querySelector("#help-content").textContent = help[1];
      openDialog(helpDialog);
    }
    return;
  }
  if (target.closest("#mobile-menu") && target.tagName === "A")
    closeMobileMenu();
});

// Search updates the collection as you type; Enter takes you to the results.
searchInputs.forEach((input) => {
  input.addEventListener("input", () => {
    state.query = input.value.trim();
    state.category = "all";
    state.author = "";
    state.offersOnly = false;
    state.savedOnly = false;
    state.showAll = Boolean(state.query);
    searchInputs.forEach((other) => {
      if (other !== input) other.value = input.value;
    });
    renderBooks();
  });
});
document.querySelectorAll(".search-form").forEach((form) =>
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    closeMobileMenu();
    scrollToFeatured();
  }),
);

menuToggle.addEventListener("click", () => {
  const isOpening = mobileMenu.hidden;
  mobileMenu.hidden = !isOpening;
  menuToggle.setAttribute("aria-expanded", String(isOpening));
  menuToggle.setAttribute("aria-label", isOpening ? "Close menu" : "Open menu");
  menuToggle.innerHTML = icon(isOpening ? "close" : "menu");
  if (isOpening) document.querySelector("#mobile-search").focus();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !mobileMenu.hidden) {
    closeMobileMenu();
    menuToggle.focus();
  }
});
window.addEventListener("resize", () => {
  if (window.innerWidth > 1200 && !mobileMenu.hidden) closeMobileMenu();
});

// Forms explain their demo-only behaviour rather than pretending to send data.
document
  .querySelector("#newsletter-form")
  .addEventListener("submit", (event) => {
    event.preventDefault();
    document.querySelector("#newsletter-status").textContent =
      "Thanks for your interest! This demo doesn't send or save email addresses.";
    event.currentTarget.reset();
  });
let accountMode = "login";
document.querySelectorAll("[data-account-mode]").forEach((button) =>
  button.addEventListener("click", () => {
    accountMode = button.dataset.accountMode;
    const signup = accountMode === "signup";
    document.querySelectorAll("[data-account-mode]").forEach((tab) => {
      const active = tab === button;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-pressed", String(active));
    });
    document.querySelector("#name-label").hidden = !signup;
    document.querySelector("#account-name").required = signup;
    document.querySelector("#account-password").autocomplete = signup
      ? "new-password"
      : "current-password";
    document.querySelector("#account-title").innerHTML =
      `${signup ? "Join the story" : "Welcome back"}<span class="period">.</span>`;
    document.querySelector("#account-submit").innerHTML =
      `${signup ? "Create account" : "Log in"} ${icon("arrow")}`;
    document.querySelector("#account-status").textContent =
      "This is a demo; account details are not submitted or saved.";
  }),
);
document.querySelector("#account-form").addEventListener("submit", (event) => {
  event.preventDefault();
  document.querySelector("#account-status").textContent =
    "Thanks! Account access is a demo, so nothing was submitted or saved.";
  document.querySelector("#account-password").value = "";
});
document.querySelector("#checkout-button").addEventListener("click", () => {
  if (!cartCount()) return;
  const subtotal = cartSubtotal();
  document.querySelector("#checkout-total").textContent = money(
    subtotal + deliveryFor(subtotal),
  );
  cartDialog.close();
  openDialog(checkoutDialog);
});

document.querySelector("#current-year").textContent = new Date().getFullYear();
renderBooks();
renderBestsellers();
renderCart();
