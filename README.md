# Mayos — Kids Store E-Commerce (Frontend)

The official frontend web application for **Mayos**, an online store dedicated to kids' clothing, toys, and essentials. Built with React and Vite, and deployed on Vercel.

🌐 **Live Store:** [mayos-frontend.vercel.app](https://vercel.app)

---

## ✨ Features

* **Product Catalog & Filtering:** Browse kids' products by category, age group, size, and price.
* **Product Details View:** Detailed product pages with multiple images, size guides, and stock availability.
* **Shopping Cart & Checkout:** Add/remove items, update quantities, and complete orders seamlessly.
* **User Accounts & Order History:** Customer registration, login, saved addresses, and order tracking.
* **Responsive Design:** Mobile-first interface optimized for shopping across phones, tablets, and desktops.

---

## 🛠️ Tech Stack

* **Framework:** [React](https://react.dev)
* **Build Tool:** [Vite](https://vite.dev)
* **Linting:** [ESLint](https://eslint.org)
* **Deployment:** [Vercel](https://vercel.com)

---

## 📂 Project Structure

```text
Mayos-frontend/
├── public/              # Static assets (logos, favicons, banners)
├── src/                 # Application source code (components, pages, context/store, services)
├── .gitignore           # Git ignored files
├── eslint.config.js     # ESLint configuration
├── index.html           # HTML entry point
├── package.json         # Dependencies and scripts
├── vercel.json          # Vercel deployment & SPA routing configuration
└── vite.config.js       # Vite configuration
```

---

## 🚀 Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org) (v18+ recommended) and `npm` installed on your machine.

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com
   cd Mayos-frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   Create a `.env` file in the root directory and link your backend API (and payment keys, if applicable):
   ```env
   VITE_API_BASE_URL=http://localhost:5000/api
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser to view the store.

---

## 📜 Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the local development server with Hot Module Replacement (HMR). |
| `npm run build` | Builds the production-ready storefront into the `dist/` folder. |
| `npm run preview` | Previews the production build locally. |
| `npm run lint` | Runs ESLint to identify and fix code quality issues. |

---

## 🚢 Deployment

This repository is connected to **Vercel** (`vercel.json` handles client-side routing). Every push to the `main` branch automatically deploys updates to [mayos-frontend.vercel.app](https://vercel.app).

---

## 🤝 Contributing

1. Fork the repository.
2. Create a new feature branch (`git checkout -b feature/your-feature`).
3. Commit your changes (`git commit -m 'Add your feature'`).
4. Push to the branch (`git push origin feature/your-feature`).
5. Open a Pull Request.
