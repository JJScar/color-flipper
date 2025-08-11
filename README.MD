# 🎨 Color Flipper

A simple, responsive, and accessible front-end project that lets you change the background color of the page by clicking a button.  
Supports two modes:
- **Simple**: Chooses from a predefined set of named/hex/RGBA colors.
- **Hex**: Generates a random hex color on each click.

This was built to practice **HTML**, **CSS**, and **Vanilla JavaScript** without libraries or frameworks.

---

## 📸 Demo

| Simple Mode | Hex Mode |
|-------------|----------|
| ![Simple Mode Screenshot](./assets/demo-simple.png) | ![Hex Mode Screenshot](./assets/demo-hex.png) |

---

## ✨ Features

- **Two modes**: Predefined colors & fully random hex colors
- **Responsive design**: Looks great on desktop and mobile
- **Accessible UI**: Semantic markup, visible focus states
- **Smooth transitions**: Background color changes are animated
- **Lightweight**: No dependencies, pure HTML/CSS/JS

---

## 🛠️ Tech Stack

- **HTML5** – semantic structure
- **CSS3** – custom styles with Flexbox & responsive units
- **JavaScript (ES6)** – DOM manipulation & event handling

---

## 📂 Project Structure
```bash
.
├── index.html        # Simple mode
├── hex.html          # Hex mode
├── styles.css        # Shared styling
├── simple_app.js     # JS for simple mode
├── hex_app.js        # JS for hex mode
└── README.md
```

---

## 🚀 Getting Started

1. **Clone the repo**
   ```bash
   git clone https://github.com/JJScar/color-flipper
   cd color-flipper
   ```
2. Open in your browser
    - Double-click `index.html` for Simple Mode
    - Double-click `hex.html` for Hex Mode
    - Or use a local server (e.g., VS Code Live Server)

## 📱 Responsive Breakpoints
The design is mobile-first with breakpoints:
- Default (mobile): 360px+
- Tablet: 640px+
- Desktop: 1024px+

## Accessibility
- Semantic HTML (<nav>, <main>, <button>)
- Proper contrast between text and backgrounds
- Focus outlines on interactive elements
- Button labels describe their actions

## 📄 License

This project is open source under the MIT License.