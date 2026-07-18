# 🛠️ Developer Guide: Local Business Site Generator (DEVREADME.md)

This developer guide contains **Master Prompts** and architectural blueprints distilled from the **Om Glass & Sliding Windows** project. You can copy-paste these prompts into advanced AI models (like Gemini, Claude, or ChatGPT) to quickly build high-end, interactive, and responsive websites for other local service businesses (e.g., fabrication shops, interior designers, modular kitchens, plumbers, car detailing, painters, etc.).

---

## 📐 The Architecture Blueprint

Every premium local business website in this design system follows a key pattern:
1.  **Aesthetic Design System:** Uses a regional/cultural or trade-specific color palette (e.g., Maharashtrian Traditional Saffron & Gold for local trust) paired with modern UI styles like **Glassmorphism** (glass-bg, blur, subtle gold/white borders).
2.  **Zero-Dependency Vanilla Stack:** Standard HTML5, CSS3 Variables & Transitions, and Vanilla JavaScript. No node modules, React, or framework build steps required for deployment. This keeps loading times instant and hosting trivial (GitHub Pages).
3.  **High-Engagement Micro-Interactions:**
    *   An interactive widget demonstrating the actual service (e.g., a sliding window, a car doors explode view, a kitchen cabinet drawers slide).
    *   Before/After image slider showing physical work results.
    *   WhatsApp integration: Lead forms that forward directly to WhatsApp with pre-formatted rich messages.
4.  **Mobile First Layouts:** Fixed call-to-action bars on mobile, hamburger drawer menus, and collapsable accordion-style sections to keep pages readable on small screens.

---

## 🚀 Master Prompt 1: The Core Website Builder
*Use this prompt to generate the foundation of the website (structure, styling, and general layouts).*

```text
Act as a Principal Frontend Engineer specializing in high-end, high-converting landing pages for local service businesses. 

I want to build a premium, single-page business website for a local service business. The details of the business are:
- Business Name: [INSERT BUSINESS NAME, e.g., Om Glass & Sliding Windows]
- Location: [INSERT CITY/AREA, e.g., Jamkhed, Ahmednagar]
- Main Services: [INSERT SERVICES, e.g., Sliding windows, partitions, fiber doors]
- Proprietor Name & Phone: [INSERT NAME & PHONE, e.g., Ambadas Pote, +91 8888949447]
- Primary Colors & Theme: [INSERT THEME, e.g., Traditional Maharashtrian Saffron, Dark Navy, Matte Gold, Glassmorphism]
- Language: [INSERT LANGUAGE, e.g., Marathi/English bilingual]

Please generate three files:
1. `index.html` - Containing semantic HTML5 structure, local SEO meta tags, header with mobile menu, Hero Section, About Us, Service Cards, Interactive Showroom, Before/After Slider, Portfolio Gallery, Customer Testimonials, Contact Form, Footer, and a floating call/WhatsApp action bar.
2. `style.css` - Custom CSS design system. Define CSS variables for the color palette, fonts, spacing, glassmorphic styles (rgba background, blur, thin gold/white borders), dark/light mode classes, scroll animations, flex/grid layouts, and responsive media queries.
3. `app.js` - JavaScript implementing header scroll states, mobile menu toggle, scroll-triggered animation toggling using IntersectionObserver, local-storage based Light/Dark theme toggle, WhatsApp form submit handler that redirects the user to WhatsApp with a pre-formatted message, and collapsible section accordion logic.

Requirements:
- Make the design feel premium, modern, and trustworthy. Use modern typography (e.g., Google Fonts) instead of browser defaults.
- Use placeholders or direct descriptions for image paths (e.g. "Public/Services/service1.jpg") so I can plug in my assets.
- Do not use Tailwind or external JS libraries. Keep it in pure HTML, CSS, and Vanilla JS.
- Ensure all interactive elements have clean IDs and class names.
```

---

## ⚙️ Master Prompt 2: Interactive 3D Exploded Component
*Use this prompt when you want to add a unique, premium interactive widget showing "how something works" or the parts of a product. (e.g., sliding window parts, sofa layers, kitchen cabinet, door lock).*

```text
Act as an expert CSS/JS animation developer. I want to build an interactive, mock-3D component that shows an "exploded" view of a physical product: [INSERT PRODUCT NAME, e.g., An Aluminium Sliding Window].

This component will be placed in a side-by-side split screen widget.
- Left side: 3D Scene containing HTML elements representing the parts of the product layered on top of each other using CSS 3D transforms (`transform: rotateX() rotateY() translateZ()`).
- Right/Bottom side: Controls including a Rotation Slider (controls Y-axis rotation in degrees) and an Explode Slider (controls the Z-axis offset/translate of the different layers to separate them in space).
- Below/Above details: An information box that dynamically displays details about the active part that is clicked or hovered on.

Specifically, write code for:
1. HTML markup containing the 3D viewport, the container, the individual layered divs representing the parts (e.g., Outer Frame, Inner Frame, Glass Pane, Lock, Bearing Rollers), and the range input sliders.
2. CSS styling establishing `perspective: 1000px`, `transform-style: preserve-3d`, relative positions, absolute positioning of parts, and hover highlights. Make the styling glassmorphic and elegant.
3. JavaScript to listen to the range inputs, calculate the rotation degrees and translation percentages, apply the styles inline, and change the active description text in the details box when a user clicks/hovers a layer.
```

---

## 🔀 Master Prompt 3: Before/After Image Slider
*Use this prompt to build the interactive split slider showing the difference between a raw project site and completed work.*

```text
Act as a Frontend Developer. Write the HTML, CSS, and Vanilla JavaScript for an interactive Before/After image comparison slider.

Specifications:
1. Structure:
   - A container with a relative position.
   - Two absolute positioned image layers (one representing "Before" and the other "After").
   - A range input slider (`<input type="range">`) layered exactly over the container.
   - Small badges saying "Before Work" (placed on the left side) and "Completed Work" (placed on the right side).
2. Styling:
   - The container must have a fixed ratio aspect-ratio or height, overflow hidden, and clean rounded corners.
   - The "Before" image occupies 100% width.
   - The "After" image is clipped dynamically using width or clip-path based on the slider value.
   - The slider input thumb should be customized to look like a dividing bar with arrows indicating you can drag it.
3. JavaScript:
   - Listen to the `input` event on the range slider.
   - Update the width (or clip-path) of the "After" image container dynamically to match the slider's value (0% to 100%).
```

---

## 🛍️ Master Prompt 4: Category Showroom with WhatsApp Sharing
*Use this prompt to build the dynamic product previewer where clicking designs updates a preview image and the WhatsApp link.*

```text
Act as a JavaScript Developer. I want to build an interactive product design showroom.

Specifications:
1. Data Model:
   - An array or object containing category keys (e.g. 'glass', 'doors', 'windows').
   - Each category contains an array of items. Each item has: `id`, `name`, `imagePath`, and `description`.
2. UI Layout:
   - A tab header: clicking a tab changes the active category.
   - A selector panel: lists thumbnails or buttons for all items in the active category.
   - A preview frame: shows the currently selected item's large image, name, and description.
   - A WhatsApp button: clicking this button redirects the user to WhatsApp with a prefilled message asking for a quote about this specific item, including the item name and image path.
3. Technical implementation:
   - Write clean JavaScript to render the thumbnails dynamically based on the active tab category.
   - Add click event listeners to update the active preview.
   - Construct the `https://wa.me/` URL dynamically using `encodeURIComponent()` whenever the active item changes.
```

---

## 📂 Master Prompt 5: Dynamic Portfolio Gallery with Lightbox
*Use this prompt to generate a filterable gallery that lets clients inspect high-quality project images.*

```text
Act as a Frontend Developer. Write the HTML, CSS, and Vanilla JS for a responsive filterable image gallery with a custom Lightbox.

Specifications:
1. Gallery Filter:
   - Filter buttons (e.g., All, Category A, Category B, Category C).
   - A grid layout displaying cards. Each card has a `data-category` attribute and a `data-src` for the full-resolution image.
   - Clicking a filter button should hide non-matching items and show matching items using a CSS fade-in animation.
2. Lightbox Modal:
   - An absolute/fixed modal wrapper overlay with a semi-transparent black background.
   - Large image container.
   - Left and Right navigation arrows.
   - Close button (X) and a caption display area.
3. JavaScript Logic:
   - Keep track of the currently filtered/visible list of images.
   - Clicking any gallery item opens the Lightbox displaying that image.
   - The Next/Prev buttons cycle through only the currently visible images.
   - Support keyboard events: `Escape` closes the lightbox, `ArrowLeft` triggers the previous slide, and `ArrowRight` triggers the next slide.
```

---

## 📝 Steps to Build a New Site in 15 Minutes

1.  **Initialize Project Files:**
    Create a new directory and create empty files `index.html`, `style.css`, and `app.js`. Create an assets directory named `Public/` to store logos, backgrounds, and service images.
2.  **Generate Core Stack:**
    Feed **Master Prompt 1** (Core Website Builder) to your AI tool. Paste the outputs into your files.
3.  **Enhance Components:**
    If you want the advanced widgets:
    *   Run **Master Prompt 2** (3D Exploded Component) and merge the HTML/CSS/JS into the respective sections.
    *   Run **Master Prompt 3** (Before/After Slider) and merge the code.
    *   Run **Master Prompt 4** (Showroom) and adapt the array with the new business's actual images and details.
4.  **Polish Layout:**
    *   Change CSS variables in `:root` to reflect the new brand's colors.
    *   Update SEO meta tags in `index.html`.
    *   Update WhatsApp phone numbers and the proprietor's contact info.
5.  **Host for Free:**
    Push the files to a GitHub repository, enable **GitHub Pages** in settings, and your client's site is live instantly!
