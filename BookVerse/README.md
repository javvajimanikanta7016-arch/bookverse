# BookVerse — Your World of Stories

A responsive, front-end bookstore demo built with semantic HTML, CSS and plain JavaScript. No framework, build step or external runtime is required.

## Run the site

1. Keep `index.html`, `style.css`, `script.js` and the `assets` folder together.
2. Open `index.html` in a modern browser. For the most consistent local-storage behaviour, serve the folder locally instead:

   ```sh
   python3 -m http.server 8000
   ```

3. Visit `http://localhost:8000`.

## What works

- Search by title, author or genre; browse categories and sale items.
- View book details, save books to a reading list (use the **Saved** filter to revisit them), and add books to the cart.
- Change quantities or remove items; subtotal, delivery, total and cart count update automatically. The cart and reading-list selections are kept in browser local storage where available.
- Example delivery is ₹59 below ₹1,000 and free from ₹1,000.
- Responsive navigation, keyboard-accessible dialogs and labelled form controls.

**Demo limitations:** The catalogue, prices and ratings are examples. Checkout does not place orders or take payment; login/sign-up and newsletter forms do not send or save personal information. Contact details are placeholders. Real transactions, accounts, subscriptions, order tracking and support require a backend and real service details.

## Customize

- Edit the `BOOKS` array and category labels in `script.js` to change titles, authors, images, prices, descriptions and genres.
- Change the palette, typography and layouts in `style.css`.
- Update the headings, categories, author profiles and footer in `index.html`.
- Images and fonts are stored locally in `assets/` so the website does not depend on an image CDN.

## Image and font credits

- The reading-room and sale banner images were AI-generated for this demo.
- Book-cover images were obtained through [Open Library](https://openlibrary.org/) and remain the property of their respective rights holders. Verify permissions before commercial use.
- J.K. Rowling photograph: Daniel Ogren, [source](https://commons.wikimedia.org/wiki/File:J._K._Rowling_2010.jpg), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/).
- Stephen King photograph: Kevin Payravi, Wikimedia Commons, [source](<https://commons.wikimedia.org/wiki/File:Stephen_King_at_the_2024_Toronto_International_Film_Festival_2_(cropped).jpg>), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
- James Clear photograph: James Clear, [source](https://commons.wikimedia.org/wiki/File:James_Clear_in_2010.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
- Paulo Coelho photograph: Paul Macleod, [source](<https://commons.wikimedia.org/wiki/File:Paulo_Coelho_2007-04-09_001_(cropped).jpg>), [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).
- Author photographs are resized and cropped for display. Verify applicable image and personality rights before publishing a commercial site.
- DM Sans and DM Serif Display are distributed under the [SIL Open Font License](https://openfontlicense.org/).
