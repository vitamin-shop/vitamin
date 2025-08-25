document.addEventListener('DOMContentLoaded', function() {
        
    let cart = [];
    const productsData = {
        "whey": [ 
            { id: 101, name: "Whey Gold Standard", price: 340, image: "https://quickimagetools.com/uploads/image_68ac3146aebbe1.27401875.png", badge: "ISOLATE" },
            { id: 102, name: "Pure Whey gns", price: 190, image: "https://quickimagetools.com/uploads/image_68ac31c68e51e9.34138263.png", badge: "CONCENTRATE" },
            { id: 103, name: "Nitro Whey gns", price: 190, image: "https://quickimagetools.com/uploads/image_68ac3269a3d220.73829201.png", badge: "PERFORMANCE" },
            { id: 104, name: "Elita Whey Protein", price: 230, image: "https://quickimagetools.com/uploads/image_68ac34bc28ef60.10864967.png", badge: "ISOLATE" },
            { id: 105, name: "Whey Complex", price: 270, image: "https://quickimagetools.com/uploads/image_68ac358ca1fff4.21645441.png", badge: "BLEND" },
            { id: 106, name: "Gold Whey vs", price: 230, image: "https://quickimagetools.com/uploads/image_68ac36c014c239.76635177.png", badge: "PREMIUM" },             
            { id: 107, name: "Nitro Tech Whey Gold", price: 270, image: "https://quickimagetools.com/uploads/image_68ac374b21a214.30834778.png", badge: "MUSCLETECH" },
            { id: 108, name: "Nitro Tech Whey Protein", price: 240, image: "https://quickimagetools.com/uploads/image_68ac37cf693ad4.58663607.png", badge: "MUSCLETECH" },
            { id: 109, name: "MrX Whey Testo", price: 220, image: "https://quickimagetools.com/uploads/image_68ac3868578a85.94815572.png", badge: "TESTO BOOST" }
        ],
        "gainers": [
            { id: 201, name: "Big Mass Gainers 6Kg", price: 210, image: "https://quickimagetools.com/uploads/image_68ac3fbf0b43d7.27692548.png", badge: "6 KG" },
            { id: 202, name: "Complex Mass Pro", price: 260, image: "https://quickimagetools.com/uploads/image_68ac41becb01c8.42245242.png", badge: "PRO SERIES" },
            { id: 203, name: "Mass Gainer Zero", price: 260, image: "https://quickimagetools.com/uploads/image_68ac416c512420.71711645.png", badge: "MASSE SÈCHE" },
            { id: 204, name: "Gold Mass", price: 160, image: "https://quickimagetools.com/uploads/image_68ac40e98397e1.75090952.png", badge: "KEVIN LEVRONE" },
            { id: 205, name: "Real Mass 6.8kg", price: 240, image: "https://quickimagetools.com/uploads/image_68ac4256ba56a2.22634787.png", badge: "6.8 KG" },
            { id: 206, name: "Serious Mass", price: 350, image: "https://quickimagetools.com/uploads/image_68ac42fe8a52b7.65420585.png", badge: "ULTRA CALORIQUE" },
            { id: 207, name: "Gain Bolic", price: 300, image: "https://quickimagetools.com/uploads/image_68ac43946964b1.41006067.png", badge: "OLIMP" },
            { id: 208, name: "Big Mass Gainer 3Kg", price: 140, image: "https://quickimagetools.com/uploads/image_68ac44a57784a6.59647869.png", badge: "3 KG" },
            { id: 209, name: "Legend Gainer", price: 260, image: "https://quickimagetools.com/uploads/image_68ac45fac67a20.10329974.png", badge: "ERIC FAVRE" },
            { id: 210, name: "Levro Legendary Mass", price: 260, image: "https://quickimagetools.com/uploads/image_68ac467e8ff4f3.14110273.png", badge: "KEVIN LEVRONE" },
            { id: 211, name: "Mass Tech Extreme", price: 350, image: "https://quickimagetools.com/uploads/image_68ac4729aa0810.06863573.png", badge: "2000" }
        ],
        "creatine": [
            { id: 301, name: "Monohydrate gns", price: 110, image: "https://quickimagetools.com/uploads/image_68ac4c3a356795.50445023.png", badge: "PUISSANCE" },
            { id: 302, name: "Rule 1", price: 150, image: "https://quickimagetools.com/uploads/image_68ac4e6f3e7031.29257015.png", badge: "AVANCÉE" },
            { id: 303, name: "Monohydrate GSN 200 Gr", price: 60, image: "https://quickimagetools.com/uploads/image_68ac4caba379a0.06499363.png", badge: "SANS RÉTENTION" },
            { id: 304, name: "Real Pharm 500 Gr", price: 110, image: "https://quickimagetools.com/uploads/image_68ac4dad163f97.20085452.png", badge: "500 GR" },
            { id: 305, name: "Scitec Nutrition", price: 130, image: "https://quickimagetools.com/uploads/image_68ac4f3ca67698.69962030.png", badge: "TOP QUALITÉ" },
            { id: 306, name: "Kevin Levrone Gold", price: 95, image: "https://quickimagetools.com/uploads/image_68ac4fcbaaf257.17197202.png", badge: "GOLD SERIES" },
            { id: 307, name: "Biotech USA", price: 130, image: "https://quickimagetools.com/uploads/image_68ac507893ac83.92125908.png", badge: "100% MICRO" },
            { id: 308, name: "Yaba Labs", price: 95, image: "https://quickimagetools.com/uploads/image_68ac511c520d32.38638735.png", badge: "HARDCORE" },
            { id: 309, name: "Platinium Muscletech", price: 170, image: "https://quickimagetools.com/uploads/image_68ac5197e21f15.20616770.png", badge: "PLATINIUM" },
            { id: 310, name: "Ostrovit 500 Gr", price: 110, image: "https://quickimagetools.com/uploads/image_68ac51dc457d86.14570109.png", badge: "500 GR" },
            { id: 311, name: "ON", price: 150, image: "https://quickimagetools.com/uploads/image_68ac5253ddd265.69897399.png", badge: "MICRONIZED" },
            { id: 312, name: "Creawin 500 Gr", price: 150, image: "https://quickimagetools.com/uploads/image_68ac4a83b40ce3.59849312.png", badge: "AVANCÉE" },
            { id: 313, name: "Creawin 300 Gr", price: 110, image: "https://quickimagetools.com/uploads/image_68ac52ee7b67d1.70550369.png", badge: "AVANCÉE" },
        ],
        "multivitamin": [ 
            { id: 401, name: "Multi Vitamin ", price: 110, image: "https://quickimagetools.com/uploads/image_68ac5774554cb0.92997402.png", badge: "ESSENTIEL" },
            { id: 402, name: "Ostrovit ", price: 90, image: "https://quickimagetools.com/uploads/image_68ac586aecf081.94688972.png", badge: "SANTÉ" },
            { id: 403, name: "Gns ", price: 20, image: "https://quickimagetools.com/uploads/image_68ac5972f3bab5.62396598.png", badge: "SOMMEIL" },
        ],
        "bruleurs": [ 
            { id: 501, name: "Lipo 6 Black ", price:120,image: "https://quickimagetools.com/uploads/image_68ac5b9f14fc92.39784646.png", badge: "SANS STIMULANT" },
            { id: 502, name: "Lipo-6 Stim Free ", price: 140, image: "https://quickimagetools.com/uploads/image_68ac5c80949872.87540446.png", badge: "ULTRA CONCENTRÉ" },
            { id: 503, name: "L Carnitine Liquide", price: 120, image: "https://quickimagetools.com/uploads/image_68ac5d57e31ba4.46181059.png", badge: "ULTRA CONCENTRÉ" },
            { id: 504, name: "L Carnitine Caps", price: 110, image: "https://quickimagetools.com/uploads/image_68ac5df53ea128.54303680.png", badge: "ULTRA CONCENTRÉ" },
        ],
        "preworkout": [ 
            { id: 601, name: "Born Rage", price: 120, image: "https://quickimagetools.com/uploads/image_68ac5e93d4f496.88803354.png", badge: "ÉNERGISANT" },
            { id: 602, name: "The Conqueror ", price: 130, image: "https://quickimagetools.com/uploads/image_68ac5f6ca20b97.90873859.png", badge: "RÉCUPÉRATION" },
            { id: 601, name: "Citrulline", price: 90,image: "https://quickimagetools.com/uploads/image_68ac68110d0a70.04804107.png", badge: "ÉNERGISANT" },
            { id: 601, name: "Arginine", price: 90,image: "https://quickimagetools.com/uploads/image_68ac68832765b5.10457377.png", badge: "ÉNERGISANT" },
        ],
        "bcaaeaa": [
            { id: 802, name: "Shaker", price: 45, image: "https://quickimagetools.com/uploads/image_68ac6b580b6801.68465749.png", badge: "100% NATUREL" },
            { id: 801, name: "Ceinture", price:130, image: "https://quickimagetools.com/uploads/image_68ac6bd26cbcc8.53992445.png", badge: "GOURMAND" },
            { id: 801, name: "Ceinture", price:130, image: "https://quickimagetools.com/uploads/image_68ac694a0aa355.71207160.png", badge: "GOURMAND" },
            { id: 801, name: "Gants", price:130, image: "https://quickimagetools.com/uploads/image_68ac6c13df2d55.11229705.png", badge: "GOURMAND" },
        ],
        "snacks": [
            { id: 801, name: "Bcaa Optimax", price:130, image: "https://quickimagetools.com/uploads/image_68ac694a0aa355.71207160.png", badge: "GOURMAND" },
            { id: 802, name: "Peanut Butter", price: 45, image: "https://quickimagetools.com/uploads/image_68ac69e16323f3.61250268.png", badge: "100% NATUREL" },
            { id: 801, name: "Eaa", price:120, image: "https://quickimagetools.com/uploads/image_68ac6a65d84d02.24932282.png", badge: "GOURMAND" },
            { id: 801, name: "Boosteur De Testo ", price:130, image: "https://quickimagetools.com/uploads/image_68ac6ae79ab141.43768382.png", badge: "GOURMAND" },
        ]
    };
    
    const allMainSections = document.querySelectorAll('main > section');
    const productsSection = document.getElementById('products-section');
    const checkoutSection = document.getElementById('checkout-section');
    
    const cartBtn = document.getElementById('cart-btn');
    const cartModal = document.getElementById('cart-modal');
    const closeCartBtn = document.getElementById('close-cart-btn');
    const cartCount = document.getElementById('cart-count');
    const cartItemsList = document.getElementById('cart-items-list');
    const cartTotalPriceEl = document.getElementById('cart-total-price');
    const goToCheckoutBtn = document.getElementById('go-to-checkout-btn');
    
    function showSection(sectionToShow, isHomePage = false) {
        allMainSections.forEach(sec => sec.classList.add('section-hidden'));
        if(isHomePage) {
            document.getElementById('hero').classList.remove('section-hidden');
            document.getElementById('categories').classList.remove('section-hidden');
             window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
             sectionToShow.classList.remove('section-hidden');
             window.scrollTo({ top: sectionToShow.offsetTop - 80, behavior: 'smooth' });
        }
    }
    
    function updateCart() {
        cartItemsList.innerHTML = '';
        let totalPrice = 0;
        let totalItems = 0;

        if (cart.length === 0) {
            cartItemsList.innerHTML = '<div class="empty-cart-message">Votre panier est vide.</div>';
            goToCheckoutBtn.disabled = true;
        } else {
            goToCheckoutBtn.disabled = false;
            cart.forEach(item => {
                totalPrice += item.price * item.quantity;
                totalItems += item.quantity;
                cartItemsList.innerHTML += `<div class="cart-item"><img src="${item.image}" alt="${item.name}" class="cart-item-image"><div class="cart-item-details"><h4>${item.name}</h4><span>${item.price} TND</span></div><div class="quantity-controls"><button class="quantity-btn" data-id="${item.id}" data-action="decrease">-</button><span>${item.quantity}</span><button class="quantity-btn" data-id="${item.id}" data-action="increase">+</button></div><button class="remove-item" data-id="${item.id}"><i class="fas fa-trash"></i></button></div>`;
            });
        }
        cartTotalPriceEl.textContent = `${totalPrice} TND`;
        cartCount.textContent = totalItems;
        
        if(totalItems > 0) {
            cartCount.style.display = 'flex';
            cartCount.classList.add('pop');
            cartCount.addEventListener('animationend', () => cartCount.classList.remove('pop'), { once: true });
        } else {
            cartCount.style.display = 'none';
        }
        
        localStorage.setItem('vitaminShopCart', JSON.stringify(cart));
    }

    function changeQuantity(productId, newQuantity) {
        const item = cart.find(item => item.id === productId);
        if (item) {
            if (newQuantity <= 0) {
                cart = cart.filter(cartItem => cartItem.id !== productId);
            } else {
                item.quantity = newQuantity;
            }
        }
        updateCart();
    }

    document.getElementById('logo-link').addEventListener('click', e => { e.preventDefault(); showSection(null, true); });
    document.getElementById('home-link').addEventListener('click', e => { e.preventDefault(); showSection(null, true); });
    document.getElementById('back-to-categories-btn').addEventListener('click', e => { e.preventDefault(); showSection(null, true); });

    cartBtn.addEventListener('click', e => { e.preventDefault(); cartModal.classList.add('active'); });
    closeCartBtn.addEventListener('click', () => cartModal.classList.remove('active'));
    cartModal.addEventListener('click', e => { if (e.target === cartModal) cartModal.classList.remove('active'); });
    
    cartItemsList.addEventListener('click', e => {
        const target = e.target.closest('button');
        if (!target) return;
        const productId = parseInt(target.dataset.id);
        if(isNaN(productId)) return;
        
        const item = cart.find(i => i.id === productId);
        if (target.classList.contains('remove-item')) changeQuantity(productId, 0);
        else if (target.dataset.action === 'increase') changeQuantity(productId, item.quantity + 1);
        else if (target.dataset.action === 'decrease') changeQuantity(productId, item.quantity - 1);
    });
    
    goToCheckoutBtn.addEventListener('click', () => {
        cartModal.classList.remove('active');
        const summaryContainer = document.getElementById('order-items-summary');
        const totalEl = document.getElementById('order-total-price');
        summaryContainer.innerHTML = '';
        let totalPrice = 0;
        cart.forEach(item => {
            totalPrice += item.price * item.quantity;
            summaryContainer.innerHTML += `<div class="order-item"><span>${item.name} (x${item.quantity})</span><span>${item.price * item.quantity} TND</span></div>`;
        });
        totalEl.textContent = `${totalPrice} TND`;
        showSection(checkoutSection);
    });

    document.getElementById('place-order-btn').addEventListener('click', () => {
        if (document.getElementById('checkout-form').checkValidity()) {
             alert('Commande passée avec succès !');
             showSection(null, true);
             cart = [];
             updateCart();
        } else {
             alert('Veuillez remplir tous les champs de livraison.');
        }
    });
    
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', function() {
            const category = this.dataset.category;
            document.getElementById('products-title').textContent = this.querySelector('h3').textContent;
            const container = document.getElementById('products-list-container');
            container.innerHTML = '';
            
            if (productsData[category]) {
                productsData[category].forEach(product => {
                    container.innerHTML += `<div class="product-card"><div class="product-image-container"><img src="${product.image}" alt="${product.name}" class="product-image"><span class="product-badge">${product.badge}</span></div><div class="product-info"><h3>${product.name}</h3><div class="product-footer"><span class="price">${product.price} TND</span><button class="btn-primary add-to-cart" data-id="${product.id}"><i class="fas fa-cart-plus"></i> Ajouter</button></div></div></div>`;
                });
            }

            showSection(productsSection);
            
            container.querySelectorAll('.add-to-cart').forEach(button => {
                button.addEventListener('click', function() {
                    if (this.classList.contains('added')) return;

                    const productId = parseInt(this.dataset.id);
                    let productData = null;
                    for(const cat in productsData){
                        const found = productsData[cat].find(p => p.id === productId);
                        if(found) { productData = found; break; }
                    }
                    if (!productData) return;

                    const existingItem = cart.find(item => item.id === productId);
                    if (existingItem) existingItem.quantity++;
                    else cart.push({ ...productData, quantity: 1 });
                    
                    updateCart();

                    // --- PARTIE ANIMATION DU BOUTON "AJOUTER" ---
                    const originalContent = this.innerHTML;
                    this.classList.add('added');
                    this.innerHTML = `<i class="fas fa-check"></i> Ajouté !`;
                    this.disabled = true;

                    setTimeout(() => {
                        this.classList.remove('added');
                        this.innerHTML = originalContent;
                        this.disabled = false;
                    }, 1500); // Le bouton revient à la normale après 1.5s
                });
            });
        });
    });
    
    const savedCart = localStorage.getItem('vitaminShopCart');
    if (savedCart) { 
        cart = JSON.parse(savedCart); 
    }
    
    const initialTotalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = initialTotalItems;
    cartCount.style.display = initialTotalItems > 0 ? 'flex' : 'none';

});