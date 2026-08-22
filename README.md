# react-billing-system
💳 A React Billing System built with useState featuring item management, quantity controls, dynamic item totals, deletion, and grand total calculation.
# 🧾 React Billing System

A simple and interactive **Billing System built with React.js** using the `useState` hook.

This project demonstrates how React state management can be used to create a practical billing application where users can add products, manage quantities, delete items, and calculate item totals and the overall grand total dynamically.

---

## ✨ Features

- ➕ Add billing items
- 📝 Enter product name
- 💰 Enter product price
- 🔢 Enter product quantity
- ⬆️ Increase quantity
- ⬇️ Decrease quantity
- 🗑️ Delete billing items
- 🧮 Calculate individual item total
- 💵 Calculate grand total
- ⚛️ React state management using `useState`
- 📱 Responsive Bootstrap UI

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| React.js | Frontend development |
| JavaScript | Application logic |
| Bootstrap | UI and responsive design |
| HTML | Application structure |
| CSS | Styling |
| React `useState` | State management |

---

## 🧠 React Concepts Used

### 1. useState

The application uses React's `useState` hook to manage:

- Product name
- Product price
- Product quantity
- Billing items

Example:

```javascript
const [Product, Setproduct] = useState("");
const [Price, SetPrice] = useState("");
const [Qty, SetQty] = useState("");
const [items, SetItems] = useState([]);
