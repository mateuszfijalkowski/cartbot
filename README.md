# Cartbot

An online electronics store with a built-in shopping assistant chatbot. It was my engineering thesis,
*"Sklep internetowy z wykorzystaniem chatbota"* (an online store with a chatbot), defended in 2025. I wrote it by
hand, before AI assistants were part of everyday coding, and it is kept here much as it was then. The interface is in
Polish.

![The store with the chatbot comparing two phones](docs/images/chatbot-compare.png)

## What it does

**The store**
- A catalogue of 24 products in six categories: smartphones, laptops, tablets, smartwatches, headphones and accessories.
- Search, a category menu, and filters by price range and brand.
- A page for each product with its full specification.
- A cart, a checkout with a choice of payment method, and an order confirmation.
- Accounts (passwords hashed with bcrypt), a profile page and favourite products.
- Toast notifications for actions such as adding to the cart.

**The chatbot**

The chatbot is rule-based: it recognises keywords and command patterns, and answers from the store's own data.

- `Szukam laptop` ("I'm looking for a laptop") lists every product in that category, with links.
- `Porównaj iphone i galaxy w kategorii smartphone` compares two products side by side, on the specs that matter for
  that category (display, processor and camera for phones; RAM, SSD and graphics card for laptops, and so on).
- Accessories: when you add a product to the cart, it suggests accessories that fit it.
- Reminders: if the cart has items for two minutes, it explains the three steps left to order. When you add a
  favourite, it brings that product up.
- Quick buttons answer common questions: order status (simulated), delivery times, payment methods and technical
  help.

![The store's home page](docs/images/home.png)

## How it is built

- **Frontend:** React (Create React App), React Router, Tailwind CSS, Font Awesome and React Toastify.
- **Backend:** Node.js with Express and SQLite (`sqlite3`), with bcrypt for passwords.
- The database creates and fills itself with the product catalogue on first start (`backend/src/database.js`).
- Docker Compose runs the two parts as separate containers.

## Running it

With Docker:

```sh
docker compose up --build
```

Or with Node.js 20 or newer, in two terminals:

```sh
cd backend && npm install && npm start      # API on http://localhost:5000
cd frontend && npm install && npm start     # store on http://localhost:3000
```

## What I would do differently today

The chatbot only understands the phrases it was written for. Rephrase a question and it answers *"Przepraszam, nie
rozumiem"* ("Sorry, I don't understand"). Today I would put a real language model behind it:

- **Natural conversation.** A model such as Claude would understand questions in any wording ("something for gaming
  under 6000 zł?") instead of fixed commands.
- **Grounded in the catalogue.** Through tool calls, the model would search products, read specifications and check the
  cart and real orders, so it recommends and compares only what the store actually sells.
- **Real advice.** It could explain the trade-offs between products, suggest accessories with a reason, and answer
  follow-up questions about the same items.
- **A proper backend for it.** The API key stays on the server, answers stream to the chat window, and a few test
  conversations check that it stays on topic.

The rest of the store would need work too: tokens instead of keeping the user in `localStorage`, the API address in
configuration rather than in the code, and tests.

## License

The code is under the [MIT License](LICENSE). Product names, photos and descriptions belong to their manufacturers.
They are used only as demo data for this academic project, and the licence does not cover them.
