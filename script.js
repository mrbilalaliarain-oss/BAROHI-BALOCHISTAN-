document.addEventListener('DOMContentLoaded', () => {
    // 1. Sticky Header
    const header = document.getElementById('main-header');
    
    function checkHeaderScroll() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }

    // Set initial state
    checkHeaderScroll();
    window.addEventListener('scroll', checkHeaderScroll);

    // 2. Mobile Menu Toggler
    const hamburger = document.getElementById('hamburger-menu');
    const navMenu = document.getElementById('nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            
            // Animate hamburger lines
            const spans = hamburger.querySelectorAll('span');
            if (navMenu.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(6px, 6px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });

        // Close menu on click of nav links
        const navLinks = navMenu.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                const spans = hamburger.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            });
        });
    }

    // 3. Dynamic Menu Loading & Filtering
    const menuGrid = document.querySelector('.menu-grid');
    const filterButtons = document.querySelectorAll('.filter-btn');

    const seedMenu = [
        { id: 1, name: "Special Desi Murgha (Zinda)", price: 2200, category: "desi-murgha", desc: "Freshly prepared organic free-range chicken, cooked to order in a classic rich gravy.", img: "https://images.unsplash.com/photo-1598515214211-89d3e73ae83b?auto=format&fit=crop&w=600&q=80" },
        { id: 2, name: "Desi Murgha White", price: 2400, category: "desi-murgha", desc: "Organic chicken simmered in a velvet white yogurt sauce with black pepper and cream.", img: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80" },
        { id: 3, name: "Desi Murgha Green", price: 2400, category: "desi-murgha", desc: "A spicy, aromatic green curry base made with fresh coriander, mint, and green chilies.", img: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80" },
        { id: 4, name: "Desi Murgha Brown", price: 2300, category: "desi-murgha", desc: "Traditionally slow-cooked in a robust brown caramelized onion and tomato gravy.", img: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80" },
        { id: 5, name: "Desi Murgha Angara with Rice", price: 2600, category: "desi-murgha", desc: "Spicy, charcoal-infused chicken gravy served with a side of aromatic Basmati rice.", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80" },
        { id: 6, name: "Chicken Karahi", price: 1450, category: "chicken", desc: "Classic bone-in chicken wok-seared with tomatoes, fresh garlic, ginger, and spices.", img: "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&w=600&q=80" },
        { id: 7, name: "Chicken Karahi White", price: 1550, category: "chicken", desc: "Mildly spiced chicken Karahi cooked in a velvety cream and yogurt base.", img: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80" },
        { id: 8, name: "Chicken Karahi Brown", price: 1500, category: "chicken", desc: "Classic brown sauce Karahi featuring pan-roasted onions and deep spices.", img: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80" },
        { id: 9, name: "Chicken Karahi Green", price: 1550, category: "chicken", desc: "Stir-fried chicken in a blend of green chilies, coriander, and native spices.", img: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80" },
        { id: 10, name: "Chicken Karahi Makhni", price: 1650, category: "chicken", desc: "Cooked in pure butter for a rich, aromatic, and extra smooth texture.", img: "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&w=600&q=80" },
        { id: 11, name: "Chicken Pakora", price: 850, category: "chicken", desc: "Deep-fried battered chicken strips seasoned with coriander seeds and chili flakes.", img: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=600&q=80" },
        { id: 12, name: "Chicken Angara with Rice", price: 1750, category: "chicken", desc: "Charcoal-smoked hot chicken dish served over hot steamed rice.", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80" },
        { id: 13, name: "Mutton Karahi", price: 2200, category: "mutton", desc: "Premium cuts of mutton wok-seared with tomato broth, ginger juliennes, and spices.", img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80" },
        { id: 14, name: "Mutton Pakora", price: 1200, category: "mutton", desc: "Deep-fried battered mutton pieces infused with crushed local spices.", img: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=600&q=80" },
        { id: 15, name: "Mutton White", price: 2400, category: "mutton", desc: "Rich mutton chunks cooked in a creamy white gravy with black pepper.", img: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80" },
        { id: 16, name: "Mutton Brown", price: 2300, category: "mutton", desc: "Slow-simmered mutton in traditional dark brown spice sauce.", img: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80" },
        { id: 17, name: "Mutton Green", price: 2400, category: "mutton", desc: "Tender mutton pieces prepared in an aromatic fresh herb green paste gravy.", img: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80" },
        { id: 18, name: "Mutton Karahi Makhni", price: 2500, category: "mutton", desc: "Mutton wok-cooked in pure creamery butter for unmatched velvety finish.", img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80" },
        { id: 19, name: "Mutton Namkeen", price: 2300, category: "mutton", desc: "Authentic salt-cured tender mutton cooked in its own fat with green chilies.", img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80" },
        { id: 20, name: "Mutton Dumpukh with Rice", price: 2800, category: "mutton", desc: "Rich slow-steamed mutton served over saffron rice, extremely tender.", img: "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?auto=format&fit=crop&w=600&q=80" },
        { id: 21, name: "Mutton Qeema", price: 1600, category: "mutton", desc: "Minced mutton sautéed with onions, green chilies, and hand-ground spices.", img: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80" },
        { id: 22, name: "Mutton Sajji", price: 2600, category: "mutton", desc: "A premium cultural specialty: slow-roasted joint meat seasoned with rock salt.", img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80" },
        { id: 23, name: "Chicken Masala Tikka", price: 320, category: "bbq", desc: "Classic bone-in quarter chicken marinated in fiery red spices and charcoal grilled.", img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80" },
        { id: 24, name: "Chicken Malai Tikka", price: 380, category: "bbq", desc: "Juicy skewers grilled on hot charcoal, coated with a luxury cream marinade.", img: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=600&q=80" },
        { id: 25, name: "Chicken Drum Stick Plate", price: 650, category: "bbq", desc: "Tender chicken drumsticks charcoal finished with signature spice rubs.", img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80" },
        { id: 26, name: "Chicken Malai Boti Plate", price: 750, category: "bbq", desc: "Creamy, melt-in-your-mouth boneless chicken cubes infused with white pepper and cardamoms.", img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80" },
        { id: 27, name: "Chicken Reshmi Kabab Plate", price: 780, category: "bbq", desc: "Finely minced skewered chicken mixed with fresh cream and coriander.", img: "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?auto=format&fit=crop&w=600&q=80" },
        { id: 28, name: "Chicken Gola Kabab Plate", price: 720, category: "bbq", desc: "Soft, circular grilled chicken spheres, flavored with hot spices.", img: "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?auto=format&fit=crop&w=600&q=80" },
        { id: 29, name: "Chicken Green Boti Plate", price: 750, category: "bbq", desc: "Spicy marinated boneless chicken cubes with mint and coriander coating.", img: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=600&q=80" },
        { id: 30, name: "Chicken Spicy Boti Plate", price: 740, category: "bbq", desc: "Fire-grilled chicken bots rubbed with crushed red chilies and lemon juice.", img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80" },
        { id: 31, name: "Brohi Special Chicken Gola Kabab", price: 850, category: "bbq", desc: "Chef's secret recipe: extra soft chicken gola kabab stuffed with green spices.", img: "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?auto=format&fit=crop&w=600&q=80" },
        { id: 32, name: "BBQ Platter", price: 2800, category: "bbq", desc: "A luxury selection of Malai Boti, Reshmi Kabab, Gola Kabab, and Tikka cuts.", img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80" },
        { id: 33, name: "Fish Raho", price: 1600, category: "fish", desc: "Crispy golden-fried local river fish marinated with special Brohi spices.", img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80" },
        { id: 34, name: "Daal Makhni", price: 600, category: "daal", desc: "Black lentils slow-cooked overnight with heavy butter and fresh spices.", img: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80" },
        { id: 35, name: "Daal Fry", price: 500, category: "daal", desc: "Yellow lentils fried with garlic cloves, cumin seeds, and green chilies in butter.", img: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80" },
        { id: 36, name: "Raita", price: 100, category: "others", desc: "Fresh cooling yogurt mixed with subtle salt and roasted cumin powder.", img: "https://images.unsplash.com/photo-1571244856341-4f3dd95db36e?auto=format&fit=crop&w=600&q=80" },
        { id: 37, name: "Salad", price: 100, category: "others", desc: "Crisp sliced cucumbers, fresh tomatoes, carrots, and onions.", img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80" },
        { id: 38, name: "Special Raita", price: 150, category: "others", desc: "Spiced yogurt combined with fresh mint paste and green chili hints.", img: "https://images.unsplash.com/photo-1571244856341-4f3dd95db36e?auto=format&fit=crop&w=600&q=80" },
        { id: 39, name: "Special Salad", price: 150, category: "others", desc: "Traditional kachumar salad with lemon juice, black pepper, and coriander.", img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80" },
        { id: 40, name: "Cold Drink", price: 100, category: "others", desc: "Chilled carbonated soft drinks (coke, sprite, fanta).", img: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=600&q=80" },
        { id: 41, name: "Water", price: 80, category: "others", desc: "Pure bottled drinking mineral water.", img: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=600&q=80" },
        { id: 42, name: "Naan", price: 60, category: "others", desc: "Fluffy clay-tandoor flatbread brushed with butter and sesame seeds.", img: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?auto=format&fit=crop&w=600&q=80" },
        { id: 43, name: "Chapati", price: 40, category: "others", desc: "Whole wheat flatbread cooked on hot iron griddles.", img: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?auto=format&fit=crop&w=600&q=80" },
        { id: 44, name: "Chai", price: 120, category: "others", desc: "Authentic Pakistani milk tea slow-brewed with cardamom.", img: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80" }
    ];

    if (menuGrid) {
        // Load items from localStorage
        let items = [];
        const localData = localStorage.getItem('brohi_menu_items');
        if (localData) {
            items = JSON.parse(localData);
        } else {
            items = [...seedMenu];
            localStorage.setItem('brohi_menu_items', JSON.stringify(items));
        }

        // Render dynamically
        renderMenuCards(items);

        // Setup filter button listeners
        if (filterButtons.length > 0) {
            filterButtons.forEach(btn => {
                btn.addEventListener('click', () => {
                    filterButtons.forEach(button => button.classList.remove('active'));
                    btn.classList.add('active');

                    const filterValue = btn.getAttribute('data-filter');
                    const menuCards = document.querySelectorAll('.menu-card');

                    menuCards.forEach(card => {
                        const cardCategory = card.getAttribute('data-category');
                        if (filterValue === 'all' || cardCategory === filterValue) {
                            card.style.display = 'flex';
                            card.style.animation = 'fadeIn 0.5s ease forwards';
                        } else {
                            card.style.display = 'none';
                        }
                    });
                });
            });
        }
    }

    function renderMenuCards(items) {
        menuGrid.innerHTML = '';
        items.forEach(item => {
            const card = document.createElement('div');
            card.className = 'menu-card';
            card.setAttribute('data-category', item.category);
            card.innerHTML = `
                <div class="menu-img-wrapper">
                    <img src="${item.img}" alt="${item.name}" class="menu-img">
                </div>
                <div class="menu-info">
                    <div class="menu-header">
                        <h3 class="menu-title">${item.name}</h3>
                        <span class="menu-price">Rs. ${item.price}</span>
                    </div>
                    <p class="menu-desc">${item.desc}</p>
                </div>
            `;
            menuGrid.appendChild(card);
        });
    }

    // 4. Lightbox Setup (gallery.html only)
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxCaption = document.getElementById('lightbox-caption');

    if (galleryItems.length > 0 && lightbox) {
        galleryItems.forEach(item => {
            item.addEventListener('click', () => {
                const img = item.querySelector('img');
                if (img) {
                    lightboxImg.src = img.src;
                    lightboxCaption.textContent = img.alt || 'Brohi Restaurant Special';
                    lightbox.classList.add('active');
                }
            });
        });

        if (lightboxClose) {
            lightboxClose.addEventListener('click', () => {
                lightbox.classList.remove('active');
            });
        }

        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                lightbox.classList.remove('active');
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && lightbox.classList.contains('active')) {
                lightbox.classList.remove('active');
            }
        });
    }
});
