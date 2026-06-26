const header = document.querySelector('.site-header');
const nav = document.querySelector('.site-nav');
const navToggle = document.querySelector('.nav-toggle');
const progressBar = document.querySelector('.scroll-progress');
const menuTabs = document.querySelector('#menu-tabs');
const menuResults = document.querySelector('#menu-results');
const menuSearch = document.querySelector('#menu-search');
const resultCount = document.querySelector('#result-count');
const eventsGrid = document.querySelector('#events-grid');
const modal = document.querySelector('#item-modal');
const modalPanel = modal?.querySelector('.modal-panel');
const modalImage = document.querySelector('#modal-image');
const modalCategory = document.querySelector('#modal-category');
const modalTitle = document.querySelector('#modal-title');
const modalDescription = document.querySelector('#modal-description');
const modalPrice = document.querySelector('#modal-price');
const reservationForm = document.querySelector('#reservation-form');
const formStatus = document.querySelector('#form-status');

let selectedCategory = 'All';
let lastFocusedElement = null;
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const pointerIsCoarse = window.matchMedia('(pointer: coarse)');
const motionAllowed = !prefersReducedMotion.matches && !pointerIsCoarse.matches;
const animatedTitles = [...document.querySelectorAll('.kinetic-title')];
const parallaxLayers = [...document.querySelectorAll('.parallax-layer')];
const floatingMedia = [...document.querySelectorAll('.float-media')];
const pageSections = [...document.querySelectorAll('main section[id]')];
const navLinks = [...document.querySelectorAll('.site-nav a')];

const categoryImages = {
   Antipasti: 'https://images.unsplash.com/photo-1541014741259-de529411b96a?auto=format&fit=crop&w=900&q=82',
   Pasta: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=900&q=82',
   Pizza: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=82',
   'Main Courses': 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=82',
   Desserts: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=82',
   Wines: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=900&q=82',
   'Champagne & Sparkling': 'https://images.unsplash.com/photo-1547595628-c61a29f496f0?auto=format&fit=crop&w=900&q=82',
   Cocktails: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=900&q=82',
   'Soft Drinks / Coffee': 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=900&q=82'
};

const categoryImagePools = {
   Antipasti: [
      'https://images.unsplash.com/photo-1541014741259-de529411b96a?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1608897013039-887f21d8c804?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1625944525533-473f1a3d54e7?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?auto=format&fit=crop&w=900&q=82'
   ],
   Pasta: [
      'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1600803907087-f56d462fd26b?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1595295333158-4742f28fbd85?auto=format&fit=crop&w=900&q=82'
   ],
   Pizza: [
      'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1594007654729-407eedc4be65?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1601924582970-9238bcb495d9?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1548369937-47519962c11a?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1571066811602-716837d681de?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?auto=format&fit=crop&w=900&q=82'
   ],
   'Main Courses': [
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1432139555190-58524dae6a55?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1534080564583-6be75777b70a?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1572449043416-55f4685c9bb7?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1553163147-622ab57be1c7?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1574484284002-952d92456975?auto=format&fit=crop&w=900&q=82'
   ],
   Desserts: [
      'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1567206563064-6f60f40a2b57?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1470324161839-ce2bb6fa6bc3?auto=format&fit=crop&w=900&q=82'
   ],
   Cocktails: [
      'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1560512823-829485b8bf24?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1605270012917-bf157c5a9541?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1575023782549-62ca0d244b39?auto=format&fit=crop&w=900&q=82'
   ],
   Wines: [
      'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1568213816046-0ee1c42bd559?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?auto=format&fit=crop&w=900&q=82'
   ],
   'Champagne & Sparkling': [
      'https://images.unsplash.com/photo-1547595628-c61a29f496f0?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1594149449911-78975a43d4f5?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1609951651556-5334e2706168?auto=format&fit=crop&w=900&q=82'
   ],
   'Soft Drinks / Coffee': [
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=82',
      'https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=900&q=82'
   ]
};

const menuData = [
   {
      category: 'Antipasti',
      items: [
         item('Bruschetta Classica', 'Toasted sourdough, San Marzano tomatoes, basil, garlic and extra virgin olive oil.', 'CHF 9.50', true),
         item('Burrata & Cherry Tomatoes', 'Creamy burrata with marinated cherry tomatoes, basil oil and aged balsamic.', 'CHF 18.50', true),
         item('Beef Carpaccio', 'Thin beef fillet, rocket, parmesan, capers and lemon dressing.', 'CHF 22.00', true),
         item('Grilled Octopus', 'Charred octopus, potato cream, paprika oil and lemon.', 'CHF 23.50', true)
      ]
   },
   {
      category: 'Pasta',
      items: [
         item('Spaghetti Carbonara', 'Guanciale, pecorino, egg yolk and black pepper.', 'CHF 24.00', true),
         item('Tagliatelle al Tartufo', 'Fresh tagliatelle with truffle cream and parmesan.', 'CHF 32.00', true),
         item('Ravioli Ricotta & Spinach', 'Ricotta spinach ravioli with sage butter.', 'CHF 26.00'),
         item('Linguine Frutti di Mare', 'Seafood linguine with tomato, garlic, white wine and herbs.', 'CHF 31.50', true)
      ]
   },
   {
      category: 'Pizza',
      items: [
         item('Margherita', 'Tomato, mozzarella, basil and olive oil.', 'CHF 16.00', true),
         item('Diavola', 'Tomato, mozzarella and spicy salami.', 'CHF 21.50'),
         item('Parma & Rucola', 'Parma ham, rocket, parmesan and cherry tomatoes.', 'CHF 25.50', true),
         item('Bufalina', 'Tomato, buffalo mozzarella, basil and olive oil.', 'CHF 23.50', true)
      ]
   },
   {
      category: 'Main Courses',
      items: [
         item('Beef Tenderloin', 'Swiss beef tenderloin with Barolo jus and seasonal vegetables.', 'CHF 58.00', true),
         item('Veal Saltimbocca', 'Veal, prosciutto, sage and white wine sauce.', 'CHF 42.00', true),
         item('Grilled Salmon', 'Salmon fillet, lemon butter and asparagus.', 'CHF 36.00'),
         item('Ossobuco Milanese', 'Braised veal shank with saffron risotto.', 'CHF 48.00', true)
      ]
   },
   {
      category: 'Desserts',
      items: [
         item('Classic Tiramisu', 'Espresso-soaked savoiardi, mascarpone and cocoa.', 'CHF 12.00', true),
         item('Panna Cotta', 'Vanilla panna cotta with berry compote.', 'CHF 10.50'),
         item('Chocolate Lava Cake', 'Warm chocolate cake with molten center and gelato.', 'CHF 14.00', true),
         item('Cannoli Siciliani', 'Crisp pastry shells with ricotta and pistachio.', 'CHF 12.50')
      ]
   },
   wineCategory('Wines', [
      ['Chianti Classico', 'Sangiovese, cherry, herbs and gentle spice.', 'CHF 12 / 68'],
      ['Barolo', 'Nebbiolo, rose, tar and powerful structure.', 'CHF 160'],
      ['Gavi di Gavi', 'Elegant Cortese with almond and citrus.', 'CHF 12 / 68'],
      ['Rosato Toscana', 'Tuscan rose with strawberry and herbs.', 'CHF 10 / 54']
   ]),
   wineCategory('Champagne & Sparkling', [
      ['Veuve Clicquot Yellow Label', 'Full, golden champagne with fine bubbles.', 'CHF 145'],
      ['Dom Perignon Vintage', 'Prestige champagne with depth and precision.', 'CHF 390'],
      ['Prosecco Superiore DOCG', 'Fresh prosecco with pear and white flowers.', 'CHF 48']
   ]),
   drinkCategory('Cocktails', [
      ['Aperol Spritz', 'Aperol, prosecco, soda and orange.', 'CHF 15.00'],
      ['Negroni', 'Gin, Campari and sweet vermouth.', 'CHF 18.00', true],
      ['Espresso Martini', 'Vodka, espresso and coffee liqueur.', 'CHF 19.00', true],
      ['Bellini', 'Peach puree and prosecco.', 'CHF 14.00']
   ]),
   drinkCategory('Soft Drinks / Coffee', [
      ['Espresso', 'Short Italian espresso.', 'CHF 4.50'],
      ['Cappuccino', 'Espresso with steamed milk foam.', 'CHF 5.80'],
      ['San Pellegrino', 'Italian sparkling mineral water.', 'CHF 6.50'],
      ['Ice Tea Lemon', 'Cold lemon iced tea.', 'CHF 5.50']
   ])
];

const events = [
   event('Live Violin Night', 'Every Thursday, 20:30', 'Candlelit Italian dinner with live violin and a dramatic wine-room atmosphere.', 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=900&q=82'),
   event('Wine Tasting Dinner', 'First Friday, 19:00', 'Five-course Italian pairing menu with cellar selections from Tuscany, Piedmont and Veneto.', 'https://images.unsplash.com/photo-1528823872057-9c018a7a7553?auto=format&fit=crop&w=900&q=82'),
   event('Private Birthday Dinner', 'On request', 'A private Calibroso table with cake, sparkling wine and personalized dinner service.', 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=900&q=82'),
   event('Business Dinner', 'Mon-Thu evenings', 'Quiet premium seating, wine recommendations and a polished menu for client dinners.', 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=82'),
   event('Romantic Dinner Setup', 'Daily by reservation', 'Rose petals, candlelight, champagne and a discreet corner table for two.', 'https://images.unsplash.com/photo-1529511582893-2d7e684dd128?auto=format&fit=crop&w=900&q=82'),
   event('Weekend DJ Lounge', 'Saturday, 22:00', 'Late dining, cocktails, warm vinyl textures and an elegant after-dinner lounge mood.', 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=82')
];

function item(name, description, price, recommended = false) {
   return { name, description, price, recommended };
}

function event(name, time, description, image) {
   return { name, time, description, image };
}

function wineCategory(category, rows) {
   return {
      category,
      items: rows.map(([name, description, price]) => item(name, description, price, price.includes('160') || price.includes('390')))
   };
}

function drinkCategory(category, rows) {
   return {
      category,
      items: rows.map(([name, description, price, recommended]) => item(name, description, price, recommended))
   };
}

function slug(value) {
   return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

function allItems() {
   return menuData.flatMap((group) => group.items.map((entry, index) => ({ ...entry, category: group.category, index })));
}

function imageFor(entry) {
   const pool = categoryImagePools[entry.category];
   return entry.image || pool?.[entry.index % pool.length] || categoryImages[entry.category] || categoryImages.Pasta;
}

function debounce(callback, delay = 140) {
   let timeout;
   return (...args) => {
      window.clearTimeout(timeout);
      timeout = window.setTimeout(() => callback(...args), delay);
   };
}

function closeNav() {
   nav?.classList.remove('active');
   navToggle?.classList.remove('active');
   navToggle?.setAttribute('aria-expanded', 'false');
}

function renderTabs() {
   const categories = ['All', ...menuData.map((group) => group.category)];
   menuTabs.innerHTML = categories.map((category) => `
      <button class="menu-tab${category === selectedCategory ? ' active' : ''}" type="button" data-category="${category}">
         ${category}
      </button>
   `).join('');
}

function renderMenu() {
   const query = menuSearch.value.trim().toLowerCase();
   const groups = menuData
      .filter((group) => selectedCategory === 'All' || group.category === selectedCategory)
      .map((group) => ({
         ...group,
         items: group.items.map((entry, index) => ({ ...entry, category: group.category, index })).filter((entry) => {
            const haystack = `${entry.name} ${entry.description} ${group.category}`.toLowerCase();
            return haystack.includes(query);
         })
      }))
      .filter((group) => group.items.length);
   const total = groups.reduce((sum, group) => sum + group.items.length, 0);

   if (resultCount) {
      resultCount.textContent = `Showing ${total} item${total === 1 ? '' : 's'}`;
   }

   menuResults.innerHTML = groups.length ? groups.map((group) => `
      <section class="category-block reveal visible" data-category-block="${group.category}">
         <div class="category-title">
            <h3>${group.category}</h3>
            <span>${group.items.length} selections</span>
         </div>
         <div class="menu-grid">
            ${group.items.map((entry) => menuCard(entry)).join('')}
         </div>
      </section>
   `).join('') : `
      <section class="category-block reveal visible">
         <div class="category-title">
            <h3>No matches</h3>
            <span>Try another search</span>
         </div>
      </section>
   `;
}

function menuCard(entry) {
   const id = `${slug(entry.category)}-${slug(entry.name)}`;
   return `
      <button class="menu-card tilt-card" type="button" data-item-id="${id}">
         <div class="menu-card-image">
            <img src="${imageFor(entry)}" alt="${entry.name}" loading="lazy" decoding="async">
         </div>
         <div class="menu-card-body">
            <div class="menu-card-top">
               <h4>${entry.name}</h4>
               <span class="price">${entry.price}</span>
            </div>
            <p>${entry.description}</p>
            ${entry.recommended ? '<span class="badge">Chef recommended</span>' : ''}
            <span class="details-link">View details</span>
         </div>
      </button>
   `;
}

function renderEvents() {
   eventsGrid.innerHTML = events.map((entry, index) => `
      <article class="event-card reveal" style="transition-delay:${index * 70}ms">
         <img src="${entry.image}" alt="${entry.name}" loading="lazy" decoding="async">
         <div class="event-card-body">
            <span>${entry.time}</span>
            <h3>${entry.name}</h3>
            <p>${entry.description}</p>
            <a href="#reservation">Reserve this event</a>
         </div>
      </article>
   `).join('');
}

function findItemById(id) {
   return allItems().find((entry) => `${slug(entry.category)}-${slug(entry.name)}` === id);
}

function openModal(entry) {
   if (!entry) return;
   lastFocusedElement = document.activeElement;
   modalImage.src = imageFor(entry);
   modalImage.alt = entry.name;
   modalCategory.textContent = entry.category;
   modalTitle.textContent = entry.name;
   modalDescription.textContent = entry.description;
   modalPrice.textContent = entry.price;
   modal.classList.add('open');
   modal.setAttribute('aria-hidden', 'false');
   document.body.classList.add('modal-locked');
   modalPanel?.focus();
}

function closeModal() {
   modal.classList.remove('open');
   modal.setAttribute('aria-hidden', 'true');
   document.body.classList.remove('modal-locked');
   if (lastFocusedElement instanceof HTMLElement) lastFocusedElement.focus();
}

function updateScrollEffects() {
   const scrollTop = window.scrollY || document.documentElement.scrollTop;
   const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
   const progress = maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0;
   progressBar.style.width = `${progress}%`;
   header.classList.toggle('scrolled', scrollTop > 24);

   if (motionAllowed) {
      parallaxLayers.forEach((layer) => {
         const rect = layer.parentElement.getBoundingClientRect();
         if (rect.bottom < 0 || rect.top > window.innerHeight) return;
         layer.style.transform = `translate3d(0, ${rect.top * -0.085}px, 0) scale(1.1)`;
      });

      animatedTitles.forEach((title) => {
         const rect = title.getBoundingClientRect();
         if (rect.bottom < 0 || rect.top > window.innerHeight) return;
         const center = rect.top + rect.height / 2;
         const distance = Math.abs(window.innerHeight / 2 - center);
         const strength = Math.max(0, 1 - distance / window.innerHeight);
         const y = (window.innerHeight / 2 - center) * 0.035;
         title.style.transform = `translate3d(0, ${y}px, 0) scale(${1 + strength * 0.055})`;
      });

      floatingMedia.forEach((media, index) => {
         const rect = media.getBoundingClientRect();
         if (rect.bottom < 0 || rect.top > window.innerHeight) return;
         const travel = (window.innerHeight - rect.top) * 0.02;
         const rotate = (index % 2 === 0 ? 1 : -1) * Math.min(5, Math.max(-5, travel * .15));
         media.style.transform = `translate3d(0, ${travel}px, 0) rotate(${rotate}deg)`;
      });
   }

   const active = pageSections.find((section) => {
      const rect = section.getBoundingClientRect();
      return rect.top <= window.innerHeight * .42 && rect.bottom >= window.innerHeight * .42;
   });

   if (active) {
      navLinks.forEach((link) => {
         link.classList.toggle('active', link.getAttribute('href') === `#${active.id}`);
      });
   }
}

function setupReveals() {
   const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
         if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
         }
      });
   }, { threshold: .16, rootMargin: '0px 0px -8% 0px' });

   document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
}

navToggle?.addEventListener('click', () => {
   const isOpen = nav.classList.toggle('active');
   navToggle.classList.toggle('active', isOpen);
   navToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.forEach((link) => {
   link.addEventListener('click', closeNav);
});

menuTabs.addEventListener('click', (event) => {
   const button = event.target.closest('.menu-tab');
   if (!button) return;
   selectedCategory = button.dataset.category;
   renderTabs();
   renderMenu();
});

menuSearch.addEventListener('input', debounce(renderMenu));

menuResults.addEventListener('click', (event) => {
   const card = event.target.closest('[data-item-id]');
   if (!card) return;
   openModal(findItemById(card.dataset.itemId));
});

document.addEventListener('click', (event) => {
   if (event.target.closest('[data-close-modal]')) closeModal();

   const categoryLink = event.target.closest('[data-category-link]');
   if (categoryLink) {
      selectedCategory = categoryLink.dataset.categoryLink;
      renderTabs();
      renderMenu();
   }
});

document.addEventListener('keydown', (event) => {
   if (event.key === 'Escape' && modal.classList.contains('open')) closeModal();
});

if (motionAllowed) {
   document.querySelectorAll('.magnetic').forEach((button) => {
      button.addEventListener('mousemove', (event) => {
      const rect = button.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      button.style.transform = `translate(${x * .12}px, ${y * .18}px)`;
      });
      button.addEventListener('mouseleave', () => {
         button.style.transform = '';
      });
   });
}

document.addEventListener('error', (event) => {
   if (event.target instanceof HTMLImageElement) {
      event.target.classList.add('image-failed');
   }
}, true);

reservationForm?.addEventListener('submit', (event) => {
   event.preventDefault();
   formStatus.textContent = 'Reservation request received. Calibroso will contact you shortly.';
   reservationForm.reset();
});

let ticking = false;
window.addEventListener('scroll', () => {
   if (!ticking) {
      window.requestAnimationFrame(() => {
         updateScrollEffects();
         ticking = false;
      });
      ticking = true;
   }
}, { passive: true });

window.addEventListener('resize', updateScrollEffects);

renderTabs();
renderMenu();
renderEvents();
setupReveals();
updateScrollEffects();
