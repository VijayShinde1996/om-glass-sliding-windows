// Set initial theme state immediately to avoid flash of dark mode
if (localStorage.getItem('theme') === 'light') {
    document.body.classList.add('light-mode');
}

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all components
    initHeaderScroll();
    initMobileMenu();
    initHeroSlider();
    initSlidingWindowWidget();
    initMultiShowroom();
    init3DExplodedWindow();
    initBeforeAfterSlider();
    initGalleryFilterAndLightbox();
    initWhatsAppForm();
    initScrollAnimations();
    initCollapsibleSections();
    initScrollUp();
    initThemeToggle();
});

/* ==========================================================================
   1. Header Scroll State
   ========================================================================== */
function initHeaderScroll() {
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

/* ==========================================================================
   2. Mobile Hamburger Menu
   ========================================================================== */
function initMobileMenu() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (menuBtn && navMenu) {
        menuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            // Toggle hamburger icon between bars and X
            const icon = menuBtn.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars');
                icon.classList.toggle('fa-times');
            }
        });

        // Close menu when a link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                const icon = menuBtn.querySelector('i');
                if (icon) {
                    icon.classList.add('fa-bars');
                    icon.classList.remove('fa-times');
                }
            });
        });
    }
}

/* ==========================================================================
   3. Hero Background Image Slider
   ========================================================================== */
function initHeroSlider() {
    const slides = document.querySelectorAll('.hero-slide');
    if (slides.length === 0) return;

    let currentSlide = 0;
    
    function nextSlide() {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }

    // Auto rotate every 5 seconds
    setInterval(nextSlide, 5000);
}

/* ==========================================================================
   4. Interactive Sliding Window Widget (Hero Section)
   ========================================================================== */
function initSlidingWindowWidget() {
    const widget = document.querySelector('.sliding-window-widget');
    const rightPane = document.querySelector('.window-pane-right');
    if (!widget || !rightPane) return;

    let isOpen = false;

    // Toggle slide on click (great for mobile & quick interaction)
    widget.addEventListener('click', (e) => {
        // Prevent sliding toggle if dragging might be implemented
        isOpen = !isOpen;
        if (isOpen) {
            rightPane.style.transform = 'translateX(82%)';
            widget.querySelector('.widget-hint').textContent = 'खिडकी बंद करा';
        } else {
            rightPane.style.transform = 'translateX(0)';
            widget.querySelector('.widget-hint').textContent = 'उघडून पहा';
        }
    });

    // Hover slide effect for desktop
    widget.addEventListener('mouseenter', () => {
        if (!isOpen) {
            rightPane.style.transform = 'translateX(82%)';
        }
    });

    widget.addEventListener('mouseleave', () => {
        if (!isOpen) {
            rightPane.style.transform = 'translateX(0)';
        }
    });
}

/* ==========================================================================
   5. Interactive Multi-Product Showroom
   ========================================================================== */
const showroomData = {
    glass: [
        { name: 'PLAIN', marathiName: 'प्लेन काच', path: 'Public/Glass-designs/Plain.jpg', desc: 'साधी, स्वच्छ आणि १००% पारदर्शक प्लेन काच' },
        { name: 'MIRROR', marathiName: 'मिरर काच (आरसा)', path: 'Public/Glass-designs/Mirror.jpg', desc: 'प्रतिबिंब दाखवणारी आणि गृहसजावटीसाठी वापरली जाणारी सुंदर मिरर काच' },
        { name: 'GOGGLE', marathiName: 'गॉगल काच', path: 'Public/Glass-designs/YOZORA.jpg', desc: 'सूर्याची थेट किरणे व अति उष्णता रोखणारी निळी/काळी टींटेड गॉगल काच' },
        { name: 'CROWN', marathiName: 'क्राउन', path: 'Public/Glass-designs/CROWN.jpg', desc: 'शाही आणि आकर्षक क्राउन नक्षीकाम' },
        { name: 'CRYSTAL', marathiName: 'क्रिस्टल', path: 'Public/Glass-designs/CRYSTAL.jpg', desc: 'पारदर्शक स्फटिक डिझाईन' },
        { name: 'YOZORA', marathiName: 'योझोरा', path: 'Public/Glass-designs/YOZORA.jpg', desc: 'रात्रीच्या चांदण्यांसारखे नक्षत्र डिझाईन' },
        { name: 'KARISHMA', marathiName: 'करिष्मा', path: 'Public/Glass-designs/KARISHMA.jpg', desc: 'अतिशय नाजूक आणि वळणदार सुंदर नक्षीकाम' },
        { name: 'SWASTIK', marathiName: 'स्वस्तिक', path: 'Public/Glass-designs/SWASTIK.jpg', desc: 'पारंपारिक आणि मांगल्यपूर्ण स्वस्तिक डिझाईन' },
        { name: 'ARIAL', marathiName: 'एरियल', path: 'Public/Glass-designs/ARIAL.jpg', desc: 'आधुनिक भौमितिक डिझाईन' },
        { name: 'KASUMI', marathiName: 'कासुमी', path: 'Public/Glass-designs/KASUMI.jpg', desc: 'धुके व हिमकणांसारखे गोपनीयता देणारे डिझाईन' },
        { name: 'MISLITE', marathiName: 'मिस्लाईट', path: 'Public/Glass-designs/MISLITE.jpg', desc: 'गोपनीयतेसाठी उत्तम क्लासिक पोत' },
        { name: 'DIAMOND', marathiName: 'डायमंड', path: 'Public/Glass-designs/DIAMOND-SQUARE.jpg', desc: 'आकर्षक डायमंड स्क्वेअर नक्षीकाम' },
        { name: 'GRILLE', marathiName: 'जाळीदार', path: 'Public/Glass-designs/GRILLE.jpg', desc: 'चौकोनी जाळीदार आकर्षक पोत' },
        { name: 'PINHEAD', marathiName: 'पिनहेड', path: 'Public/Glass-designs/PINHEAD.jpg', desc: 'बारीक दाणेदार आधुनिक पोत' },
        { name: 'PRIME', marathiName: 'प्राईम', path: 'Public/Glass-designs/PRIME.jpg', desc: 'प्रीमियम उभ्या रेषांचे डिझाईन' },
        { name: 'RUBIK', marathiName: 'रुबिक', path: 'Public/Glass-designs/RUBIK.jpg', desc: 'रुबिक क्यूब प्रमाणे 3D चौकोन' },
        { name: 'SIGMA', marathiName: 'सिग्मा', path: 'Public/Glass-designs/SIGMA.jpg', desc: 'आधुनिक आणि आकर्षक नक्षीकाम' },
        { name: 'VICTORY', marathiName: 'व्हिक्टरी', path: 'Public/Glass-designs/VICTORY.jpg', desc: 'विजयी व्ही-आकाराचे कोरीवकाम डिझाईन' },
        { name: 'DD', marathiName: 'डीडी', path: 'Public/Glass-designs/DD.jpg', desc: 'डबल डिझाईन फ्रॉस्टेड फिनिश' }
    ],
    windows: [
        { name: 'WINDOW_1', marathiName: 'थ्री-ट्रॅक खिडकी', path: 'Public/Window-designs/Window-Ready1.jpg', desc: 'मजबूत आणि टिकाऊ थ्री-ट्रॅक स्लाईडिंग खिडकी डास प्रतिबंधक जाळीसह' },
        { name: 'WINDOW_2', marathiName: 'टू-ट्रॅक खिडकी', path: 'Public/Window-designs/Window-Ready2.jpg', desc: 'बेडरूमसाठी योग्य टू-ट्रॅक स्लाईडिंग काचेची खिडकी' },
        { name: 'WINDOW_3', marathiName: 'पाउडर कोटेड खिडकी', path: 'Public/Window-designs/Window-Ready3.jpg', desc: 'विविध रंगांमध्ये उपलब्ध उत्कृष्ट फिनिशिंग असलेली खिडकी' },
        { name: 'WINDOW_4', marathiName: 'मॉडर्न खिडकी फिटिंग', path: 'Public/Window-designs/Window-Ready4.jpg', desc: 'घराला आधुनिक लूक देणारी काचेची फिटिंग खिडकी' },
        { name: 'WINDOW_STOCK', marathiName: 'खिडकी मटेरियल स्टॉक', path: 'Public/Window-designs/Windows-Stock.jpg', desc: 'आमच्याकडे नेहमी उपलब्ध असणारा दर्जेदार खिडकी साहित्य स्टॉक' }
    ],
    doors: [
        { name: 'FIBER_DOOR', marathiName: 'फायबर दरवाजा', path: 'Public/Fibre-doors/Modern single door handle with very beautiful  and Grey colour_.jpg', desc: 'वॉटरप्रूफ आणि मजबूत फायबर दरवाजा, बाथरुमसाठी सर्वोत्तम' },
        { name: 'LAMINATED_DOOR', marathiName: 'लॅमिनेटेड दरवाजा', path: 'Public/Laminated-doors/download (2).jpg', desc: 'सुंदर फिनिशिंग असलेला आणि वर्षानुवर्षे टिकणारा लॅमिनेटेड फ्लश डोअर' },
        { name: 'PINE_DOOR', marathiName: 'पाईन लाकडी दरवाजा', path: 'Public/Pine-doors/download (1).jpg', desc: 'नॅचरल वूड फिनिश असलेला मजबूत पाईन लाकडी दरवाजा' },
        { name: 'SAGVANI_DOOR_1', marathiName: 'सागवानी मुख्य दरवाजा', path: 'Public/Sagvani-doors/download.jpg', desc: 'पारंपारिक सागवानी लाकडाचे कोरीव काम असलेला मुख्य दरवाजा' },
        { name: 'SAGVANI_DOOR_2', marathiName: 'सागवानी कोरीव दरवाजा', path: 'Public/Sagvani-doors/sagwan door.jpg', desc: 'अत्यंत रेखीव आणि भव्य सागवानी मुख्य प्रवेशद्वार डिझाईन' }
    ],
    aluminium: [
        { name: 'ALU_DESIGN_1', marathiName: 'ॲल्युमिनियम डिझाईन १', path: 'Public/Aluminium-designs/Aluminium-design1.jpg', desc: 'मजबूत ॲल्युमिनियम सेक्शन कोटिंग काम' },
        { name: 'ALU_DESIGN_2', marathiName: 'ॲल्युमिनियम डिझाईन २', path: 'Public/Aluminium-designs/Aluminium-designs2.jpg', desc: 'आधुनिक ॲल्युमिनियम दरवाजा आणि चॅनेल फ्रेम' },
        { name: 'ALU_CATALOGUE_COVER', marathiName: 'ॲल्युमिनियम कॅटलॉग कव्हर', path: 'Public/Product-catalogue/Aluminium-Catalogue.jpg', desc: 'आमच्या सर्व ॲल्युमिनियम प्रोफाइल्सची माहिती देणारे कॅटलॉग कव्हर' }
    ],
    partitions: [
        { name: 'PARTITION_WORK_1', marathiName: 'ॲल्युमिनियम पार्टीशन १', path: 'Public/Partision-designs/Partision.jpg', desc: 'कार्यालय आणि दुकानांसाठी केलेले काचेचे ॲल्युमिनियम पार्टीशन काम' },
        { name: 'PARTITION_WORK_2', marathiName: 'ॲल्युमिनियम पार्टीशन २', path: 'Public/Partision-designs/Partision2.jpg', desc: 'कार्यालायाच्या अंतर्गत रचनेसाठी सुबक पार्टीशन डिझाईन' },
        { name: 'PARTITION_WORK_3', marathiName: 'ॲल्युमिनियम पार्टीशन ३', path: 'Public/Partision-designs/Partision3.jpg', desc: 'ग्लास डोअरसह आधुनिक ऑफिस कॅबिन पार्टीशन काम' }
    ]
};

function initMultiShowroom() {
    const tabButtons = document.querySelectorAll('.showroom-tab-btn');
    const selectorPanel = document.getElementById('textureSelector');
    const generalImg = document.getElementById('generalPreviewImg');
    const previewTitle = document.getElementById('previewTextureName');
    const previewDesc = document.getElementById('previewTextureDesc');
    const zoomBtn = document.getElementById('previewZoomBtn');
    const whatsappBtn = document.getElementById('previewWhatsappBtn');

    if (!selectorPanel || !previewTitle) return;

    let activeCategory = 'glass';
    let activeItem = null;

    function renderSelector(category) {
        selectorPanel.innerHTML = '';
        const items = showroomData[category];
        if (!items || items.length === 0) return;

        items.forEach((item, index) => {
            const btn = document.createElement('button');
            btn.className = `texture-option-btn ${index === 0 ? 'active' : ''}`;
            btn.innerHTML = `
                <img src="${item.path}" alt="${item.marathiName}" class="texture-thumb" onerror="this.src='Public/Shop-logo/logo.png'">
                <span class="texture-name">${item.marathiName}</span>
            `;
            selectorPanel.appendChild(btn);

            btn.addEventListener('click', () => {
                document.querySelectorAll('.texture-option-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                selectItem(item);
            });
        });

        // Set initial item
        selectItem(items[0]);
    }

    function selectItem(item) {
        activeItem = item;
        previewTitle.textContent = item.marathiName;
        previewDesc.textContent = item.desc;

        // Simplify showroom image loading (all templates merged to general preview)
        if (generalImg) generalImg.src = item.path;

        // Update WhatsApp Inquiry Button for specific item
        if (whatsappBtn) {
            const message = `*ओम ग्लास & स्लाईडिंग विंडोज - चौकशी*
---------------------------------------
मला आपल्या डिझाईन गॅलरीमधील या डिझाईनमध्ये रस आहे: *${item.marathiName}*
फोटो पाथ: ${item.path}
कृपया मला याबद्दल अधिक माहिती व साधारण खर्च सांगावा.`;
            whatsappBtn.href = `https://wa.me/918888949447?text=${encodeURIComponent(message)}`;
        }
    }

    // Set tab event listeners
    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            tabButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            activeCategory = btn.getAttribute('data-showroom');
            renderSelector(activeCategory);
        });
    });

    // Render initial category (glass)
    renderSelector('glass');

    // Zoom listener for active preview item
    if (zoomBtn) {
        zoomBtn.addEventListener('click', () => {
            if (activeItem) {
                openLightbox(activeItem.path, `${activeItem.marathiName} - ${activeItem.desc}`);
            }
        });
    }
}

/* ==========================================================================
   6. Before/After Image Slider (Gallery Section)
   ========================================================================== */
function initBeforeAfterSlider() {
    const slider = document.querySelector('.ba-resize-slider');
    const afterImg = document.querySelector('.ba-after-img');

    if (slider && afterImg) {
        slider.addEventListener('input', (e) => {
            const sliderValue = e.target.value;
            afterImg.style.width = `${sliderValue}%`;
        });
    }
}

/* ==========================================================================
   7. Gallery Filtering & Fullscreen Lightbox
   ========================================================================== */
let galleryItemsData = []; // Cache list of images in gallery

function initGalleryFilterAndLightbox() {
    const filterButtons = document.querySelectorAll('.tab-btn[data-filter]');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    // Store image info for lightbox navigation
    galleryItemsData = Array.from(galleryItems).map(item => ({
        src: item.getAttribute('data-src'),
        title: item.querySelector('.gallery-item-title').textContent,
        category: item.getAttribute('data-category'),
        element: item
    }));

    // Filter logic
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active state from other buttons in the product/gallery sections
            const filterVal = btn.getAttribute('data-filter');
            
            // Highlight active button
            btn.parentElement.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Toggle visibility of items
            galleryItems.forEach(item => {
                const category = item.getAttribute('data-category');
                if (filterVal === 'all' || category === filterVal) {
                    item.style.display = 'block';
                    // Animation trigger
                    item.style.animation = 'fadeInUp 0.5s ease forwards';
                } else {
                    item.style.display = 'none';
                }
            });
            
            // Re-cache current visible items for lightbox slide list
            updateVisibleItems(filterVal);
        });
    });

    // Lightbox Click Listeners
    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            const imgSrc = item.getAttribute('data-src');
            const title = item.querySelector('.gallery-item-title').textContent;
            const category = item.querySelector('.gallery-item-category').textContent;
            openLightbox(imgSrc, `${title} (${category})`);
        });
    });

    // Close Lightbox listeners
    const lightbox = document.getElementById('lightbox');
    const closeBtn = document.querySelector('.lightbox-close');
    const prevBtn = document.querySelector('.lightbox-prev');
    const nextBtn = document.querySelector('.lightbox-next');

    if (lightbox) {
        closeBtn.addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeLightbox();
        });

        // Navigation
        prevBtn.addEventListener('click', slidePrev);
        nextBtn.addEventListener('click', slideNext);

        // Key presses
        document.addEventListener('keydown', (e) => {
            if (lightbox.style.display === 'flex') {
                if (e.key === 'Escape') closeLightbox();
                if (e.key === 'ArrowLeft') slidePrev();
                if (e.key === 'ArrowRight') slideNext();
            }
        });
    }
}

let activeVisibleItems = [];
let currentLightboxIndex = 0;

function updateVisibleItems(filterVal) {
    if (filterVal === 'all') {
        activeVisibleItems = [...galleryItemsData];
    } else {
        activeVisibleItems = galleryItemsData.filter(item => item.category === filterVal);
    }
}

function openLightbox(src, captionText) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    
    if (!lightbox || !lightboxImg) return;

    lightboxImg.src = src;
    lightboxCaption.textContent = captionText;
    lightbox.style.display = 'flex';
    document.body.style.overflow = 'hidden'; // Stop page scroll

    // Find current index in visible list
    if (activeVisibleItems.length === 0) activeVisibleItems = [...galleryItemsData];
    currentLightboxIndex = activeVisibleItems.findIndex(item => item.src === src);
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    if (lightbox) {
        lightbox.style.display = 'none';
        document.body.style.overflow = ''; // Re-enable page scroll
    }
}

function slidePrev(e) {
    if (e) e.stopPropagation();
    if (activeVisibleItems.length <= 1) return;
    
    currentLightboxIndex = (currentLightboxIndex - 1 + activeVisibleItems.length) % activeVisibleItems.length;
    const prevItem = activeVisibleItems[currentLightboxIndex];
    
    document.getElementById('lightboxImg').src = prevItem.src;
    document.getElementById('lightboxCaption').textContent = `${prevItem.title}`;
}

function slideNext(e) {
    if (e) e.stopPropagation();
    if (activeVisibleItems.length <= 1) return;

    currentLightboxIndex = (currentLightboxIndex + 1) % activeVisibleItems.length;
    const nextItem = activeVisibleItems[currentLightboxIndex];

    document.getElementById('lightboxImg').src = nextItem.src;
    document.getElementById('lightboxCaption').textContent = `${nextItem.title}`;
}

/* ==========================================================================
   8. Contact Form - WhatsApp Redirection
   ========================================================================== */
function initWhatsAppForm() {
    const form = document.getElementById('inquiryForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Retrieve form fields
        const name = document.getElementById('formName').value.trim();
        const phone = document.getElementById('formPhone').value.trim();
        const product = document.getElementById('formProduct').value;
        const message = document.getElementById('formMessage').value.trim();

        // Validation
        if (!name || !phone || !message) {
            alert('कृपया सर्व माहिती अचूक भरा!');
            return;
        }

        // WhatsApp number of the owner (Ambadas Pote: 8888949447)
        const ownerWhatsApp = '918888949447';

        // Format Marathi message for WhatsApp redirect (Marathi only)
        const whatsAppMessage = `*ओम ग्लास & स्लाईडिंग विंडोज - नवीन चौकशी* 
---------------------------------------
👤 *नाव:* ${name}
📞 *संपर्क क्रमांक:* ${phone}
🛠️ *काम / चौकशी प्रकार:* ${product}
✉️ *संदेश:* ${message}
---------------------------------------
(वेबसाईटवरून पाठवण्यात आलेला संदेश)`;

        // Construct URL
        const whatsappUrl = `https://wa.me/${ownerWhatsApp}?text=${encodeURIComponent(whatsAppMessage)}`;

        // Open in new window
        window.open(whatsappUrl, '_blank');
        
        // Reset form
        form.reset();
    });
}

/* ==========================================================================
   9. Scroll Triggered Animations
   ========================================================================== */
function initScrollAnimations() {
    const animElements = document.querySelectorAll('.scroll-animate');

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                    // Once animated, we can unobserve if we only want it to animate once
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15, // Trigger when 15% of element is in view
            rootMargin: '0px 0px -50px 0px'
        });

        animElements.forEach(el => observer.observe(el));
    } else {
        // Fallback for older browsers
        animElements.forEach(el => el.classList.add('animated'));
    }
}

/* ==========================================================================
   10. Collapsible / Expandable Sections (Accordion)
   ========================================================================== */
function initCollapsibleSections() {
    const toggleButtons = document.querySelectorAll('.section-toggle-btn');
    toggleButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const section = btn.closest('section');
            const textSpan = btn.querySelector('.toggle-text');
            
            section.classList.toggle('collapsed');
            
            if (textSpan) {
                if (section.classList.contains('collapsed')) {
                    textSpan.textContent = 'विस्तार करा';
                } else {
                    textSpan.textContent = 'बंद करा';
                }
            }
        });
    });
}

/* ==========================================================================
   11. 3D Explodable Window Model
   ========================================================================== */
function init3DExplodedWindow() {
    const explodeSlider = document.getElementById('explodeSlider');
    const rotateSlider = document.getElementById('rotateSlider');
    const explodeVal = document.getElementById('explodeVal');
    const rotateVal = document.getElementById('rotateVal');
    const scene3d = document.getElementById('scene3d');

    const partOuterFrame = document.getElementById('partOuterFrame');
    const partInnerFrame = document.getElementById('partInnerFrame');
    const partGlassPane = document.getElementById('partGlassPane');
    const partLock = document.getElementById('partLock');
    const partRollerLeft = document.getElementById('partRollerLeft');
    const partRollerRight = document.getElementById('partRollerRight');

    const infoTitle = document.getElementById('infoTitle');
    const infoDesc = document.getElementById('infoDesc');

    if (!explodeSlider || !rotateSlider || !scene3d) return;

    let explodePercent = 0;
    let rotationDeg = 30;

    const partsInfo = {
        outer: {
            title: 'ॲल्युमिनियम आउटर फ्रेम (Outer Frame)',
            desc: 'भिंतीला घट्ट बसवली जाणारी मुख्य बाह्य चौकट. आम्ही १८ गेज जाडीचे हिंडाल्को / जिंदाल कंपनीचे उत्कृष्ट चॅनेल वापरतो, जे गंज-मुक्त आणि दीर्घकाळ टिकणारे असते.'
        },
        inner: {
            title: 'ॲल्युमिनियम शटर फ्रेम (Inner Shutter Frame)',
            desc: 'काच पकडून ठेवणारी आणि रुळांवर फिरणारी अंतर्गत चौकट. याचे डिझाईन आवाजरहित स्लाइडिंग होण्यासाठी अचूक मोजमापाने बनवले जाते.'
        },
        glass: {
            title: 'दर्जेदार काच (Glass Pane)',
            desc: '५ मिमी जाडीची टफन ग्लास किंवा ग्राहकांच्या मागणीनुसार डिझाईन केलेली काच. सुरक्षितता आणि बाहेरील धूळ/आवाज रोखण्यासाठी ही अत्यंत फायदेशीर ठरते.'
        },
        lock: {
            title: 'सुरक्षित टच लॉक (Touch Lock)',
            desc: 'खिडकी आतील बाजूने सहज आणि सुरक्षित लॉक करण्यासाठी वापरले जाणारे मॉडर्न टच लॉक. हे वापरण्यास अत्यंत सोपे आहे.'
        },
        roller: {
            title: 'बेअरिंग रोलर (Bearing Rollers)',
            desc: 'खिडकीच्या खालील भागात बसवलेले हेवी-ड्यूटी बेअरिंग रोलर्स. यामुळे खिडकी अगदी एका बोटाने सुद्धा विनाआवाज सहज मागे-पुढे सरकते.'
        }
    };

    function update3DModel() {
        explodePercent = explodeSlider.value;
        rotationDeg = rotateSlider.value;

        explodeVal.textContent = `${explodePercent}%`;
        rotateVal.textContent = `${rotationDeg}°`;

        scene3d.style.transform = `rotateX(-15deg) rotateY(${rotationDeg}deg)`;

        const outerZ = -explodePercent * 1.5;
        const innerZ = -explodePercent * 0.4;
        const glassZ = explodePercent * 0.4;
        const lockZ = explodePercent * 1.5;
        const rollerY = explodePercent * 0.8;
        const rollerZ = explodePercent * 0.4;

        if (partOuterFrame) partOuterFrame.style.transform = `translateZ(${outerZ}px)`;
        if (partInnerFrame) partInnerFrame.style.transform = `translateZ(${innerZ}px)`;
        if (partGlassPane) partGlassPane.style.transform = `translateZ(${glassZ}px)`;
        if (partLock) partLock.style.transform = `translateZ(${lockZ}px)`;
        
        if (partRollerLeft) partRollerLeft.style.transform = `translateY(${rollerY}px) translateZ(${rollerZ}px)`;
        if (partRollerRight) partRollerRight.style.transform = `translateY(${rollerY}px) translateZ(${rollerZ}px)`;
    }

    explodeSlider.addEventListener('input', update3DModel);
    rotateSlider.addEventListener('input', update3DModel);

    function setInfo(partKey) {
        document.querySelectorAll('.part-3d').forEach(el => el.classList.remove('active-part'));
        
        const info = partsInfo[partKey];
        if (info) {
            infoTitle.innerHTML = `<i class="fa-solid fa-circle-check"></i> ${info.title}`;
            infoDesc.textContent = info.desc;
        }
    }

    if (partOuterFrame) {
        partOuterFrame.addEventListener('mouseenter', () => { partOuterFrame.classList.add('active-part'); setInfo('outer'); });
        partOuterFrame.addEventListener('click', () => { setInfo('outer'); });
    }
    if (partInnerFrame) {
        partInnerFrame.addEventListener('mouseenter', () => { partInnerFrame.classList.add('active-part'); setInfo('inner'); });
        partInnerFrame.addEventListener('click', () => { setInfo('inner'); });
    }
    if (partGlassPane) {
        partGlassPane.addEventListener('mouseenter', () => { partGlassPane.classList.add('active-part'); setInfo('glass'); });
        partGlassPane.addEventListener('click', () => { setInfo('glass'); });
    }
    if (partLock) {
        partLock.addEventListener('mouseenter', () => { partLock.classList.add('active-part'); setInfo('lock'); });
        partLock.addEventListener('click', () => { setInfo('lock'); });
    }
    if (partRollerLeft || partRollerRight) {
        const rollerHover = () => {
            if (partRollerLeft) partRollerLeft.classList.add('active-part');
            if (partRollerRight) partRollerRight.classList.add('active-part');
            setInfo('roller');
        };
        if (partRollerLeft) {
            partRollerLeft.addEventListener('mouseenter', rollerHover);
            partRollerLeft.addEventListener('click', () => { setInfo('roller'); });
        }
        if (partRollerRight) {
            partRollerRight.addEventListener('mouseenter', rollerHover);
            partRollerRight.addEventListener('click', () => { setInfo('roller'); });
        }
    }

    update3DModel();
}

/* ==========================================================================
   12. Scroll to Top Behavior
   ========================================================================== */
function initScrollUp() {
    const scrollUpBtn = document.getElementById('scrollUpBtn');
    if (!scrollUpBtn) return;
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollUpBtn.classList.add('visible');
        } else {
            scrollUpBtn.classList.remove('visible');
        }
    });
}

/* ==========================================================================
   13. Dark & Bright Mode Theme Toggle
   ========================================================================== */
function initThemeToggle() {
    const toggleBtn = document.getElementById('themeToggleBtn');
    if (!toggleBtn) return;
    
    // Set toggle button icon state initially
    const icon = toggleBtn.querySelector('i');
    if (icon) {
        if (document.body.classList.contains('light-mode')) {
            icon.className = 'fa-solid fa-sun';
        } else {
            icon.className = 'fa-solid fa-moon';
        }
    }
    
    toggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        
        // Update icons on ALL theme toggle buttons present in the DOM (works on index and catalog headers)
        const allToggleBtns = document.querySelectorAll('#themeToggleBtn i');
        const isLight = document.body.classList.contains('light-mode');
        
        localStorage.setItem('theme', isLight ? 'light' : 'dark');
        
        allToggleBtns.forEach(iconEl => {
            iconEl.className = isLight ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
        });
    });
}
