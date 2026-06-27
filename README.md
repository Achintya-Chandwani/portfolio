# Achintya Chandwani — Portfolio Website

A fully responsive personal portfolio website built with **pure HTML, CSS, and JavaScript** — zero frameworks.

🌐 **Live Demo:** [https://portfolio-achintya25.netlify.app](https://portfolio-achintya25.netlify.app)

---

## 📁 Folder Structure

```
portfolio/
├── index.html
├── style.css
├── script.js
├── main-logo.jpeg
├── profile-photo.jpeg
├── dau-logo.png
├── mg-logo.png
├── xavier-logo.png
├── Achintya_Resume.pdf
├── .gitignore
└── README.md
```

---

## ✨ Features

- Particle network canvas animation in the hero section
- Typewriter effect cycling through roles
- Scroll-triggered animations (custom, no library)
- Active nav link highlight on scroll
- EmailJS contact form integration
- Fully responsive — mobile hamburger menu included
- Smooth scroll with fixed navbar offset

---

## 🛠️ Tech Stack

| Layer  | Technology                        |
|--------|-----------------------------------|
| Markup | HTML5                             |
| Style  | CSS3 (custom properties)          |
| Logic  | Vanilla JavaScript (ES6+)         |
| Fonts  | Google Fonts — Inter, Poppins     |
| Email  | EmailJS                           |

---

## ⚙️ EmailJS Setup

1. Go to [emailjs.com](https://www.emailjs.com/) and create a free account.
2. Create a **Service** and an Email **Template**.
3. Open `script.js` and replace the three placeholders:

```js
emailjs.init("YOUR_EMAILJS_PUBLIC_KEY");
// ...
emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", { ... })
```

---

## 🚀 Deployed on Netlify

Live at: [https://portfolio-achintya25.netlify.app](https://portfolio-achintya25.netlify.app)

---

## 📄 License

© 2025 Achintya Chandwani — All rights reserved.
