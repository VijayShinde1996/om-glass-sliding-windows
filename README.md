# ओम ग्लास & स्लाईडिंग विंडोज (Om Glass & Sliding Windows)

[![Website Status](https://img.shields.io/website?url=https%3A%2F%2Fvijayshinde1996.github.io%2Fom-glass-sliding-windows%2F&logo=github&style=flat-flat)](https://vijayshinde1996.github.io/om-glass-sliding-windows/)
[![Tech Stack](https://img.shields.io/badge/Tech--Stack-HTML5%20%7C%20CSS3%20%7C%20JS%20(ES6%2B)-blue?style=flat-flat)](#tech-stack)
[![Proprietor](https://img.shields.io/badge/Proprietor-Ambadas%20Pote-orange?style=flat-flat)](tel:8888949447)
[![Location](https://img.shields.io/badge/Location-Nannaj,%20Jamkhed-green?style=flat-flat)](https://maps.google.com/?q=Nannaj+Jamkhed+Sonegaon+Road)

A premium, highly interactive, and responsive Marathi-language business website designed and developed for **Om Glass & Sliding Windows**, located in Nannaj, Jamkhed, Ahmednagar. This website serves as a digital showroom, enabling local customers to explore various glass designs, sliding windows, partitions, fiber doors, laminated doors, and sagvani (teak wood) doors.

---

## 🌐 Live Website Links

You can access the live website at either of the following links:
- **GitHub Pages:** [vijayshinde1996.github.io/om-glass-sliding-windows](https://vijayshinde1996.github.io/om-glass-sliding-windows/)

---

## 🌟 Key Interactive Features

The application is packed with high-end interactive UI/UX features designed using custom JavaScript and modern CSS:

### 1. 🎛️ 3D Interactive Explodable Window Model
- Built using **pure CSS 3D transforms** (no heavy WebGL/Three.js dependencies).
- Features controls to rotate the window (`0°` to `360°`) and "explode" it (`0%` to `100%`) to view component parts in space.
- Hovering or clicking on window elements (Outer Frame, Inner Shutter, Glass Pane, Touch Lock, Bearing Rollers) updates a dynamic information panel in Marathi with details about their specifications and quality.

### 2. 🎦 Interactive Multi-Product Design Showroom
- Allows users to preview different material styles across 5 categories: **काचेचे डिझाईन्स** (Glass), **खिडक्यांचे डिझाईन्स** (Windows), **दरवाजांचे डिझाईन्स** (Doors), **ॲल्युमिनियम डिझाईन्स** (Aluminium), and **पार्टीशन डिझाईन्स** (Partitions).
- Dynamic thumbnail generation and selection updates the primary display image.
- Includes a WhatsApp inquiry button that automatically generates a custom message prepopulated with the selected design's name and image path to streamline orders.

### 3. ↔️ Before/After Work Slider
- An interactive drag-based slide-overlay widget showing a visual comparison between a site "Before Work" (raw materials/frame cutting) and "After Work" (finished sliding window installation).

### 4. 🖼️ Filterable Portfolio Gallery & Lightbox
- Categorized portfolio gallery of completed projects.
- Smooth filtering animations.
- Fully functional custom Lightbox overlay for zooming in on images, complete with image captions, Next/Previous controls, and keyboard navigation support (`Esc`, `ArrowLeft`, `ArrowRight`).

### 5. 💬 Smart WhatsApp Inquiry Form
- A lead-generation contact form.
- Validates inputs (Name, Phone number, query type, message) and redirects the user directly to a pre-filled WhatsApp message sent to the proprietor's contact number (+91 8888949447).

### 6. 🌓 Light & Dark Theme Toggle
- Aesthetic styling theme toggle with persistent state saved in the browser's `localStorage` to prevent screen flash on reloads.

### 7. 📄 Digital Product Catalogue
- A dedicated [catalogue.html](file:///f:/VIJAY_SHINDE/Courses/6-Full-Stack/ReactJS/2-Projects/3-OM-Glass-Sliding-Windows/catalogue.html) page featuring an embedded PDF viewer.
- Fully responsive styling featuring a customized fallback cover preview and direct PDF download options for mobile devices.

---

## 🛠️ Tech Stack

This project is built using a modern, lightweight frontend setup focused on high performance and zero external dependencies:

*   **Markup:** HTML5 (semantic structure, metadata for local SEO in Marathi)
*   **Styling:** CSS3 (Custom properties/CSS variables, flexbox, grid, 3D transforms, micro-animations, media queries)
*   **Logics:** Vanilla JavaScript (ES6+, DOM manipulation, IntersectionObserver for scroll animations, LocalStorage, event handling)
*   **Icons:** FontAwesome v6.4 (loaded via CDN)
*   **Typography:** Google Fonts (Poppins for English, and Rozha One, Gotu, Yatra One, Noto Sans Devanagari for Marathi elements)

---

## 📂 Project Structure

```text
3-OM-Glass-Sliding-Windows/
│
├── index.html           # Main landing page (Marathi, contains all main sections)
├── catalogue.html       # Product catalogue viewer & download page
├── style.css            # Custom CSS styling rules, theme variables, and 3D animations
├── app.js               # Application logic & interactive component scripts
├── README.md            # Project documentation (this file)
│
└── Public/              # Business assets, logos, and product designs
    ├── Aluminium-designs/
    ├── Fibre-doors/
    ├── Glass-designs/   # Includes various textures (Crown, Crystal, Yozora, etc.)
    ├── Glass-pasting/
    ├── Home-Snaps/
    ├── Laminated-doors/
    ├── Partision-designs/
    ├── Pine-doors/
    ├── Product-catalogue/ # Contains PDF and image catalogue files
    ├── Sagvani-doors/
    ├── Shop-images/
    ├── Shop-logo/
    ├── Shop-visiting-card/
    └── Window-designs/
```

---

## 🚀 Running Locally

To run the project on your local machine:

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/vijayshinde1996/om-glass-sliding-windows.git
    cd om-glass-sliding-windows
    ```

2.  **Open in Browser:**
    Since this website is built with pure HTML, CSS, and Vanilla JS, no build step or installation is required.
    *   Simply double-click `index.html` to open it in any web browser.
    *   *Recommended:* Open the folder in VS Code and run it using the **Live Server** extension to ensure correct path references for PDFs and assets.

---

## 👨‍💻 Developer Credits

Designed and developed with ❤️ by **मामा भाचे ग्रुप (Mama Bhache Group)**.

---

## 📞 Contact details

**Proprietor:** प्रो. अंबादास पोते (Ambadas Pote)  
**Address:** सोनेगाव रोड, कृष्णा डिजिटल शेजारी, नान्नज, ता. जामखेड, जि. अहमदनगर - ४१३२०१  
**Mobile/WhatsApp:** +९१ ८८८८९४९४४७  
