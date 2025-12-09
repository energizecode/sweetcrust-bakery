# Sweetcrust Bakery 🍰

> A delightful online bakery shop with an intuitive menu, shopping cart, and WhatsApp support FAB.

[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![HTML5](https://img.shields.io/badge/HTML5-E34C26?style=flat&logo=html5&logoColor=white)](https://html.spec.whatwg.org/)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)](https://www.w3.org/Style/CSS/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)](https://www.javascript.com/)
[![Bootstrap 5](https://img.shields.io/badge/Bootstrap%205-7952B3?style=flat&logo=bootstrap&logoColor=white)](https://getbootstrap.com/)

---

## 📱 Follow Us

Connect with us on social media for the latest updates, promotions, and behind-the-scenes content:

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=flat&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/energizecode)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=flat&logo=instagram&logoColor=white)](https://www.instagram.com/energizecodetech247/)
[![Facebook](https://img.shields.io/badge/Facebook-1877F2?style=flat&logo=facebook&logoColor=white)](https://www.facebook.com/energizecodetech247)
[![X](https://img.shields.io/badge/X-000000?style=flat&logo=x&logoColor=white)](https://x.com/energizecode)
[![YouTube](https://img.shields.io/badge/YouTube-FF0000?style=flat&logo=youtube&logoColor=white)](https://youtube.com/@energizecode)
[![TikTok](https://img.shields.io/badge/TikTok-000000?style=flat&logo=tiktok&logoColor=white)](https://www.tiktok.com/@energizecode)
[![Threads](https://img.shields.io/badge/Threads-000000?style=flat&logo=threads&logoColor=white)](https://www.threads.com/@energizecodetech247)
[![Medium](https://img.shields.io/badge/Medium-000000?style=flat&logo=medium&logoColor=white)](https://medium.com/@energizecode)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat&logo=github&logoColor=white)](https://github.com/energizecode)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-25D366?style=flat&logo=whatsapp&logoColor=white)](https://wa.me/2349058009420)
[![Email](https://img.shields.io/badge/Email-D14836?style=flat&logo=gmail&logoColor=white)](mailto:energizecodetech@gmail.com)

---

## 🎯 Features

- **📦 Responsive Product Menu** – Browse all bakery items with beautiful product cards.
- **🛒 Smart Shopping Cart** – Add/remove items, update quantities, and view your cart instantly (no page reload required).
- **💳 Secure Checkout** – Integrated Paystack payment gateway for safe transactions.
- **📱 Mobile-First Design** – Fully responsive layout that works seamlessly on all devices.
- **🤖 WhatsApp Support FAB** – Floating action button for quick WhatsApp assistance.
- **♿ Accessible** – ARIA labels, keyboard navigation, live regions for screen readers, and semantic HTML.
- **⚡ Fast & Lightweight** – Static HTML/CSS/JS with localStorage-based cart persistence.
- **🎨 Modern UI/UX** – Bootstrap 5 components with smooth animations and transitions.
- **✨ Real-Time Notifications** – Toast notifications for cart updates with fly-to-cart animations.
- **📊 Cart Badge** – Live-updating navbar badge showing item count (with smart clamping for large quantities).

---

## 🚀 Quick Start

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No build process or dependencies required — just HTML, CSS, and vanilla JavaScript

### Installation

1. **Clone or download this repository:**
   ```bash
   git clone https://github.com/energizecode/sweetcrust-bakery.git
   cd sweetcrust-bakery
   ```

2. **Open in your browser:**
   - Double-click `index.html` to open locally, or
   - Use a local server (recommended):
     ```bash
     # Using Python 3
     python -m http.server 8000
     # Then visit http://localhost:8000 in your browser
     
     # OR using Node.js (with http-server)
     npx http-server .
     # Then visit http://localhost:8080
     ```

3. **Explore the site:**
   - Visit the home page (`index.html`)
   - Browse the menu on (`card-menu.html`)
   - Add items to your cart
   - Proceed to checkout

---

## 📂 Project Structure

```
sweetcrust-bakery/
├── index.html              # Home page with hero, about, contact sections
├── card-menu.html          # Shop menu with product cards and cart
├── README.md               # This file
│
├── assets/
│   ├── css/
│   │   └── style.css       # All styles, responsive breakpoints, animations
│   ├── js/
│   │   └── main.js         # Cart logic, smooth scroll, FAB, form validation
│   └── img/
│       ├── hero-bakery.png
│       ├── chocolate-cake.png
│       ├── croissant.png
│       ├── strawberry-tart.png
│       ├── confessionaries.png
│       ├── sweetcrest-brand-logo.png
│       ├── a-baker.png
│       └── [product images]
```

---

## 🎨 Key Pages

### 1. **Home Page** (`index.html`)
- Hero section with call-to-action
- About section introducing Sweetcrust Bakery
- Menu preview
- Contact form
- Responsive navbar with cart badge

### 2. **Shop Menu** (`card-menu.html`)
- Full product catalog with images, prices, and descriptions
- Add-to-cart buttons with data attributes
- Mini-cart modal accessible from navbar
- Full cart page with:
  - Product images and details
  - Quantity adjustment (+ / -)
  - Remove item functionality
  - Subtotal calculation
  - Checkout with Paystack integration
- Persistent cart via localStorage

### 3. **Navigation**
- Fixed navbar with responsive hamburger menu
- Live cart count badge (clamped at 99+)
- WhatsApp FAB (visible during menu/contact sections)
- Smooth scroll to sections

---

## 💻 Technologies

| Technology | Purpose |
|---|---|
| **HTML5** | Semantic markup and structure |
| **CSS3** | Styling, animations, responsive design (mobile-first) |
| **JavaScript (Vanilla)** | Cart logic, DOM manipulation, event handling |
| **Bootstrap 5** | UI components (navbar, modals, buttons, toasts) |
| **Bootstrap Icons** | Icon library (WhatsApp, cart, etc.) |
| **localStorage** | Client-side cart persistence |
| **Paystack API** | Payment processing (demo key included) |

---

## 🛍️ Cart Features

### Add to Cart
- Click "Add to Cart" on any product
- Item is immediately added to localStorage
- Toast notification confirms the action
- Navbar badge updates in real-time
- Fly-to-cart animation plays (on menu page)

### Mini Cart
- Access from navbar cart icon
- Shows all items with thumbnails
- Quick remove buttons
- Subtotal calculation
- Link to checkout

### Full Cart Page
- View all items with images
- Adjust quantities with +/- buttons
- Remove individual items
- See subtotal
- Proceed to checkout

### Checkout
- Enter delivery location and email
- Paystack payment integration (demo mode)
- On success: cart is cleared and user redirected to home

---

## ♿ Accessibility

This project is built with accessibility in mind:

- **Semantic HTML** – Proper use of heading levels, lists, and form elements
- **ARIA Labels** – All interactive elements have descriptive labels
- **Keyboard Navigation** – All features work with keyboard (Tab, Enter, Space, Escape)
- **Screen Reader Support** – Live regions announce cart updates and notifications
- **Color Contrast** – Meets WCAG AA standards
- **Focus Management** – Clear visual focus states and focus trapping in modals

---

## ⚙️ Configuration

### Update WhatsApp Number
Edit `assets/js/main.js` and find the WhatsApp FAB section:
```javascript
fab.href = 'https://wa.me/2349058009420'; // Replace with your number
```
Use international format without `+`, e.g., `2349058009420` for +234-905-800-9420.

### Update Paystack Key
In `assets/js/main.js`, replace the demo key:
```javascript
key: 'pk_test_97b60a33863f228dd78a0eb9be713137fc22d6d7', // Replace with your live key
```
Get your key from [Paystack Dashboard](https://dashboard.paystack.com/).

### Customize Product Images
- Replace image files in `assets/img/`
- Update product card `data-img` attributes in `card-menu.html`

---

## 📊 Browser Support

| Browser | Version | Status |
|---|---|---|
| Chrome | Latest | ✅ Fully Supported |
| Firefox | Latest | ✅ Fully Supported |
| Safari | Latest | ✅ Fully Supported |
| Edge | Latest | ✅ Fully Supported |
| Mobile Browsers | Latest | ✅ Fully Supported |

---

## Notes / NB

- **Paystack Integration**: Currently using a demo key. Replace with live key for production.
- **localStorage Limitations**: Cart data is stored client-side only. For multi-device sync, consider integrating a backend database.
- **No Inventory Management**: Quantities are not validated against actual stock.

---


## 📝 Code Quality

### CSS
- Uses CSS custom properties for theming
- Mobile-first responsive design
- Organized with sections and comments
- Unused selectors periodically reviewed and removed

### JavaScript
- Modular IIFE pattern for cart logic
- Event delegation for efficiency
- Comprehensive error handling
- Comments for complex sections
- No external dependencies (except Bootstrap UI)

---

## 🤝 Contributing

Contributions are welcome! Here's how:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

## 👨‍💼 Author

**Energizecode**

- 📱 WhatsApp: [+234-905-800-9420](https://wa.me/2349058009420)
- 📧 Email: [energizecodetech@gmail.com](mailto:energizecodetech@gmail.com)
- 💼 LinkedIn: [@energizecode](https://www.linkedin.com/in/energizecode)
- 🎥 YouTube: [@energizecode](https://youtube.com/@energizecode)
- 📍 Instagram: [@energizecodetech247](https://www.instagram.com/energizecodetech247/)
- 📍 GitHub: [@energizecode](https://github.com/energizecode)

---

## 🙏 Acknowledgments

- [Bootstrap](https://getbootstrap.com/) – UI Framework
- [Bootstrap Icons](https://icons.getbootstrap.com/) – Icon Library
- [Paystack](https://paystack.com/) – Payment Gateway
- Our amazing customers for supporting Sweetcrust Bakery!

---

## 📞 Support

Need help? Reach out via:
- **WhatsApp**: [+234-905-800-9420](https://wa.me/2349058009420)
- **Email**: [energizecodetech@gmail.com](mailto:energizecodetech@gmail.com)
- **GitHub Issues**: [Report a bug](https://github.com/energizecode/sweetcrust-bakery/issues)
- **LinkedIn**: [@energizecode](https://www.linkedin.com/in/energizecode)
- **X (Twitter)**: [@energizecode](https://x.com/energizecode)

---

**Last Updated:** November 14, 2025  
**Version:** 1.0.0
