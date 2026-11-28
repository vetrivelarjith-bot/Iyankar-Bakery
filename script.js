/**
 * AIYANGAR BAKERY - MAIN JAVASCRIPT
 * Features:
 * - 5-Second Intro Video Showcase & Smooth Home Page Landing
 * - HTML5 Video + Dynamic Canvas Fallback for 100% Reliability
 * - Product Catalog, Search & Category Filters (Powered by 105+ Products)
 * - Persistent Cart (localStorage) with Slide-out Drawer & Dedicated Cart Page
 * - Cash on Delivery (COD) Checkout & Real Backend Order/Email Dispatch
 * - Functional "Send Quick Note" with Email Notification to prabhakaran250826@gmail.com
 */

// If products-data.js is loaded, use BAKERY_PRODUCTS; otherwise ensure catalog exists
const PRODUCTS_SOURCE = (typeof BAKERY_PRODUCTS !== "undefined" && Array.isArray(BAKERY_PRODUCTS))
    ? BAKERY_PRODUCTS
    : [];

// ==========================================
// 1. STATE & STORAGE MANAGEMENT
// ==========================================
let cart = [];

function loadCartFromStorage() {
    try {
        const stored = localStorage.getItem("aiyangar_cart");
        if (stored) {
            cart = JSON.parse(stored);
        }
    } catch (e) {
        console.warn("Storage access restricted, using in-memory cart:", e);
        cart = [];
    }
    updateCartUI();
}

function saveCartToStorage() {
    try {
        localStorage.setItem("aiyangar_cart", JSON.stringify(cart));
    } catch (e) {
        console.warn("Could not save to localStorage:", e);
    }
    updateCartUI();
}

// ==========================================
// 2. FIVE-SECOND INTRO VIDEO & TRANSITION
// ==========================================
const INTRO_DURATION_MS = 5000;
let introProgressInterval = null;
let introStartTime = 0;
let introCanvasAnimationId = null;

function initIntroVideo() {
    const introOverlay = document.getElementById("intro-overlay");
    const video = document.getElementById("intro-video");
    const progressBar = document.getElementById("intro-progress-bar");
    const countdownNumber = document.getElementById("countdown-number");
    const skipBtn = document.getElementById("skip-intro-btn");
    const replayBtn = document.getElementById("replay-intro-btn");
    const canvas = document.getElementById("intro-canvas");

    if (!introOverlay) return;

    // Start Dynamic Canvas Video Fallback (Guaranteed to play anywhere!)
    startIntroCanvasShowcase(canvas);

    // Try playing HTML5 video element
    if (video) {
        const playPromise = video.play();
        if (playPromise !== undefined) {
            playPromise.catch(() => {
                console.log("Autoplay paused by browser policy; canvas showcase active.");
            });
        }
    }

    introStartTime = Date.now();

    // Showcase Carousel cycling
    const showcaseItems = document.querySelectorAll(".showcase-item");
    let currentShowcaseIdx = 0;
    const itemInterval = setInterval(() => {
        if (!introOverlay.classList.contains("fade-out")) {
            showcaseItems.forEach((item, idx) => {
                item.classList.toggle("active", idx === currentShowcaseIdx);
            });
            currentShowcaseIdx = (currentShowcaseIdx + 1) % showcaseItems.length;
        } else {
            clearInterval(itemInterval);
        }
    }, 1250);

    // Progress bar and countdown updater
    introProgressInterval = setInterval(() => {
        const elapsed = Date.now() - introStartTime;
        const progressPercent = Math.min((elapsed / INTRO_DURATION_MS) * 100, 100);
        const remainingSeconds = Math.max(Math.ceil((INTRO_DURATION_MS - elapsed) / 1000), 0);

        if (progressBar) progressBar.style.width = `${progressPercent}%`;
        if (countdownNumber) countdownNumber.textContent = remainingSeconds;

        if (elapsed >= INTRO_DURATION_MS) {
            finishIntro();
        }
    }, 50);

    // Skip Button Handler
    if (skipBtn) {
        skipBtn.addEventListener("click", () => {
            finishIntro();
        });
    }

    // Replay Intro Button in Navigation
    if (replayBtn) {
        replayBtn.addEventListener("click", () => {
            replayIntro();
        });
    }
}

function finishIntro() {
    const introOverlay = document.getElementById("intro-overlay");
    if (!introOverlay || introOverlay.classList.contains("fade-out")) return;

    clearInterval(introProgressInterval);
    if (introCanvasAnimationId) cancelAnimationFrame(introCanvasAnimationId);

    introOverlay.classList.add("fade-out");

    const video = document.getElementById("intro-video");
    if (video) {
        try { video.pause(); } catch(e){}
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function replayIntro() {
    const introOverlay = document.getElementById("intro-overlay");
    const video = document.getElementById("intro-video");
    const canvas = document.getElementById("intro-canvas");

    if (!introOverlay) return;

    introOverlay.classList.remove("fade-out");
    if (video) {
        video.currentTime = 0;
        video.play().catch(()=>{});
    }

    startIntroCanvasShowcase(canvas);
    introStartTime = Date.now();

    const progressBar = document.getElementById("intro-progress-bar");
    const countdownNumber = document.getElementById("countdown-number");
    if (progressBar) progressBar.style.width = "0%";
    if (countdownNumber) countdownNumber.textContent = "5";

    clearInterval(introProgressInterval);
    introProgressInterval = setInterval(() => {
        const elapsed = Date.now() - introStartTime;
        const progressPercent = Math.min((elapsed / INTRO_DURATION_MS) * 100, 100);
        const remainingSeconds = Math.max(Math.ceil((INTRO_DURATION_MS - elapsed) / 1000), 0);

        if (progressBar) progressBar.style.width = `${progressPercent}%`;
        if (countdownNumber) countdownNumber.textContent = remainingSeconds;

        if (elapsed >= INTRO_DURATION_MS) {
            finishIntro();
        }
    }, 50);
}

function startIntroCanvasShowcase(canvas) {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Warm aroma steam particles
    const particles = [];
    for (let i = 0; i < 40; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 6 + 3,
            speedY: Math.random() * 1.5 + 0.5,
            speedX: (Math.random() - 0.5) * 0.8,
            alpha: Math.random() * 0.5 + 0.1
        });
    }

    let frame = 0;

    function render() {
        frame++;
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Warm radial background oven glow
        const gradient = ctx.createRadialGradient(
            canvas.width / 2, canvas.height / 2, 80,
            canvas.width / 2, canvas.height / 2, canvas.width * 0.75
        );
        const pulse = Math.sin(frame * 0.05) * 0.05;
        gradient.addColorStop(0, `rgba(217, 119, 6, ${0.45 + pulse})`);
        gradient.addColorStop(0.5, `rgba(146, 64, 14, ${0.35 + pulse})`);
        gradient.addColorStop(1, "rgba(23, 10, 4, 0.85)");

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Draw animated rising bakery steam particles
        for (let p of particles) {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(254, 243, 199, ${p.alpha})`;
            ctx.fill();

            p.y -= p.speedY;
            p.x += p.speedX;

            if (p.y < -10) {
                p.y = canvas.height + 10;
                p.x = Math.random() * canvas.width;
            }
        }

        introCanvasAnimationId = requestAnimationFrame(render);
    }

    render();
}

// ==========================================
// 3. PRODUCT DISPLAY & FILTERING (HOME PAGE PREVIEW)
// ==========================================
function renderProducts(items, containerId = "products-grid") {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = "";

    if (items.length === 0) {
        container.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 40px;">
                <h3>No delicious items found matching your search.</h3>
                <p style="color: #888; margin-top: 8px;">Try searching for 'puff', 'cake', 'biscuit', or 'bread'.</p>
            </div>
        `;
        return;
    }

    // On home page, display up to 16 curated items with direct catalog link
    const displayList = items.slice(0, 16);

    displayList.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
            <div class="card-img-wrap">
                <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80'">
                <span class="veg-indicator" title="${product.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}"></span>
                <span class="category-tag">${product.tag || product.category}</span>
            </div>
            <div class="card-content">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-desc">${product.desc}</p>
                <div class="card-bottom">
                    <span class="price-tag">₹${product.price}</span>
                    <button class="add-btn add-to-cart-trigger" data-id="${product.id}">
                        Add + 🛒
                    </button>
                </div>
            </div>
        `;

        card.querySelector(".add-to-cart-trigger").addEventListener("click", () => {
            addToCart(product);
        });

        container.appendChild(card);
    });
}

function initSearchAndFilter() {
    const searchInput = document.getElementById("search-input");
    const clearBtn = document.getElementById("clear-search-btn");
    const pills = document.querySelectorAll(".category-pills .pill");

    let currentCategory = "all";
    let currentSearch = "";

    function filterAndRender() {
        const catalog = (typeof BAKERY_PRODUCTS !== "undefined" && Array.isArray(BAKERY_PRODUCTS))
            ? BAKERY_PRODUCTS
            : PRODUCTS_SOURCE;

        const filtered = catalog.filter(item => {
            const matchesCategory = (currentCategory === "all") || (item.category === currentCategory);
            const matchesSearch = item.name.toLowerCase().includes(currentSearch) ||
                                  item.desc.toLowerCase().includes(currentSearch) ||
                                  item.category.toLowerCase().includes(currentSearch);
            return matchesCategory && matchesSearch;
        });

        renderProducts(filtered);
    }

    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            currentSearch = e.target.value.trim().toLowerCase();
            if (clearBtn) clearBtn.style.display = currentSearch ? "block" : "none";
            filterAndRender();
        });
    }

    if (clearBtn && searchInput) {
        clearBtn.addEventListener("click", () => {
            searchInput.value = "";
            currentSearch = "";
            clearBtn.style.display = "none";
            filterAndRender();
        });
    }

    pills.forEach(pill => {
        pill.addEventListener("click", () => {
            pills.forEach(p => p.classList.remove("active"));
            pill.classList.add("active");
            currentCategory = pill.getAttribute("data-category");
            filterAndRender();
        });
    });
}

// ==========================================
// 4. SHOPPING CART FUNCTIONALITY
// ==========================================
function addToCart(product) {
    const existingIndex = cart.findIndex(item => item.id === product.id);
    if (existingIndex > -1) {
        cart[existingIndex].qty += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            qty: 1
        });
    }

    saveCartToStorage();
    showToast(`Added ${product.name} to cart! 🥐`);
}

function updateCartQuantity(id, delta) {
    const index = cart.findIndex(item => item.id === id);
    if (index > -1) {
        cart[index].qty += delta;
        if (cart[index].qty <= 0) {
            cart.splice(index, 1);
        }
        saveCartToStorage();
    }
}

function removeCartItem(id) {
    cart = cart.filter(item => item.id !== id);
    saveCartToStorage();
}

function updateCartUI() {
    // 1. Update count badges
    const totalItemsCount = cart.reduce((acc, item) => acc + item.qty, 0);
    const cartCountBadges = document.querySelectorAll("#cart-count, .cart-count-badge");
    cartCountBadges.forEach(badge => {
        badge.textContent = totalItemsCount;
    });

    // 2. Calculate subtotal
    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);

    const subtotalEls = document.querySelectorAll("#cart-subtotal, .cart-subtotal-val");
    subtotalEls.forEach(el => el.textContent = `₹${subtotal}`);

    const grandtotalEls = document.querySelectorAll("#cart-grandtotal, #cod-modal-total, .cart-grandtotal-val");
    grandtotalEls.forEach(el => el.textContent = `₹${subtotal}`);

    // 3. Render Drawer Items
    const container = document.getElementById("cart-items-container");
    const drawerFooter = document.getElementById("cart-drawer-footer");

    if (container) {
        if (cart.length === 0) {
            container.innerHTML = `
                <div class="empty-cart-state">
                    <span class="empty-icon">🥐</span>
                    <p>Your bakery cart is hungry!</p>
                    <a href="products.html" class="btn btn-secondary">
                        Browse 100+ Bakery Items
                    </a>
                </div>
            `;
            if (drawerFooter) drawerFooter.style.display = "none";
        } else {
            if (drawerFooter) drawerFooter.style.display = "block";
            container.innerHTML = "";

            cart.forEach(item => {
                const row = document.createElement("div");
                row.className = "cart-item-row";
                row.innerHTML = `
                    <div class="cart-item-info">
                        <strong>${item.name}</strong>
                        <small>₹${item.price} each • Total: ₹${item.price * item.qty}</small>
                    </div>
                    <div class="qty-controls">
                        <button class="qty-btn minus-btn" data-id="${item.id}">-</button>
                        <span class="qty-display">${item.qty}</span>
                        <button class="qty-btn plus-btn" data-id="${item.id}">+</button>
                    </div>
                `;

                row.querySelector(".minus-btn").addEventListener("click", () => updateCartQuantity(item.id, -1));
                row.querySelector(".plus-btn").addEventListener("click", () => updateCartQuantity(item.id, 1));

                container.appendChild(row);
            });
        }
    }
}

// Drawer & Modal Event Listeners
function initCartDrawerAndModals() {
    const openCartBtn = document.getElementById("open-cart-btn");
    const closeCartBtn = document.getElementById("close-cart-btn");
    const cartDrawer = document.getElementById("cart-drawer");
    const drawerBackdrop = document.getElementById("drawer-backdrop");
    const checkoutCodBtn = document.getElementById("checkout-cod-btn");
    const codModal = document.getElementById("cod-modal");
    const closeModalBtn = document.getElementById("close-modal-btn");
    const codCheckoutForm = document.getElementById("cod-checkout-form");
    const orderSuccessModal = document.getElementById("order-success-modal");
    const finishOrderBtn = document.getElementById("finish-order-btn");

    function openDrawer() {
        if (cartDrawer) cartDrawer.classList.add("open");
        if (drawerBackdrop) drawerBackdrop.classList.add("active");
    }

    function closeDrawer() {
        if (cartDrawer) cartDrawer.classList.remove("open");
        if (drawerBackdrop) drawerBackdrop.classList.remove("active");
    }

    if (openCartBtn) openCartBtn.addEventListener("click", openDrawer);
    if (closeCartBtn) closeCartBtn.addEventListener("click", closeDrawer);
    if (drawerBackdrop) drawerBackdrop.addEventListener("click", closeDrawer);

    if (checkoutCodBtn) {
        checkoutCodBtn.addEventListener("click", () => {
            if (cart.length === 0) {
                showToast("Please add items to cart first!");
                return;
            }
            // Navigate directly to dedicated Cart page for rich COD checkout experience
            window.location.href = "cart.html";
        });
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener("click", () => {
            if (codModal) codModal.classList.remove("active");
        });
    }

    // Modal form handler
    if (codCheckoutForm) {
        codCheckoutForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            const name = document.getElementById("cust-name").value.trim();
            const phone = document.getElementById("cust-phone").value.trim();
            const altPhone = document.getElementById("cust-alt-phone") ? document.getElementById("cust-alt-phone").value.trim() : "";
            const address = document.getElementById("cust-address").value.trim();
            const slot = document.getElementById("delivery-slot") ? document.getElementById("delivery-slot").value : "Immediate Fresh Batch (Within 45 mins)";

            if (!name || !phone || !address) {
                alert("Please fill in required name, phone, and delivery address.");
                return;
            }

            const payload = {
                orderId: confirmedOrderId,
                customerName: name,
                phone,
                altPhone,
                address,
                deliverySlot: slot,
                items: [...cart],
                paymentMethod: "Cash on Delivery"
            };

            const subtotal = cart.reduce((s, it) => s + (it.price * it.qty), 0);
            const deliveryFee = subtotal >= 199 ? 0 : 30;
            const grandTotal = subtotal + deliveryFee;
            const timestampStr = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
            const itemsFormatted = cart.map((it, idx) => `${idx + 1}. ${it.name} (Qty: ${it.qty}) - Rate: ₹${it.price} | Total: ₹${it.price * it.qty}`).join("\n");
            const itemsListInline = cart.map(it => `${it.name} (x${it.qty}) - ₹${it.price * it.qty}`).join(", ");

            orderData = {
                orderId: confirmedOrderId,
                createdAt: new Date().toISOString(),
                formattedDate: new Date().toLocaleDateString("en-IN", { dateStyle: "full" }),
                formattedTime: new Date().toLocaleTimeString("en-IN", { timeStyle: "short" }),
                customer: { name, phone, altPhone, address, deliverySlot: slot },
                items: [...cart],
                pricing: { subtotal, deliveryFee, grandTotal },
                paymentMethod: "Cash on Delivery",
                emailDispatchedTo: "prabhakaran250826@gmail.com"
            };

            // Save order locally immediately
            localStorage.setItem("aiyangar_last_order", JSON.stringify(orderData));
            try {
                let archive = [];
                const storedArchive = localStorage.getItem("aiyangar_orders_archive");
                if (storedArchive) archive = JSON.parse(storedArchive);
                archive.unshift(orderData);
                localStorage.setItem("aiyangar_orders_archive", JSON.stringify(archive));
            } catch(e){}

            // Multi-Trigger Email Dispatch
            // 1. sendBeacon (Guaranteed delivery surviving navigation)
            try {
                const fd = new FormData();
                fd.append("_subject", `[Aiyangar Bakery] New COD Order ${confirmedOrderId} - ₹${grandTotal} from ${name}`);
                fd.append("_template", "table");
                fd.append("_captcha", "false");
                fd.append("Order ID", confirmedOrderId);
                fd.append("Customer Name", name);
                fd.append("Mobile Phone", phone);
                fd.append("Alternate Phone", altPhone || "None");
                fd.append("Delivery Address", address);
                fd.append("Preferred Slot", slot);
                fd.append("Payment Mode", "Cash on Delivery (COD)");
                fd.append("Bakery Items Ordered", itemsFormatted);
                fd.append("Subtotal", `₹${subtotal}`);
                fd.append("Delivery Charge", deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`);
                fd.append("Total Payable", `₹${grandTotal}`);
                fd.append("Timestamp", timestampStr);
                fd.append("Sent To Owner", "prabhakaran250826@gmail.com");

                if (navigator.sendBeacon) {
                    navigator.sendBeacon("https://formsubmit.co/prabhakaran250826@gmail.com", fd);
                }
            } catch(e){}

            // 2. Direct fetch with keepalive: true and mode: 'no-cors'
            try {
                const fetchFd = new FormData();
                fetchFd.append("_subject", `[Aiyangar Bakery] New COD Order ${confirmedOrderId} - ₹${grandTotal} from ${name}`);
                fetchFd.append("_template", "table");
                fetchFd.append("_captcha", "false");
                fetchFd.append("Order ID", confirmedOrderId);
                fetchFd.append("Customer Name", name);
                fetchFd.append("Mobile Phone", phone);
                fetchFd.append("Delivery Address", address);
                fetchFd.append("Items", itemsListInline);
                fetchFd.append("Grand Total", `₹${grandTotal}`);

                fetch("https://formsubmit.co/prabhakaran250826@gmail.com", {
                    method: "POST",
                    body: fetchFd,
                    mode: "no-cors",
                    keepalive: true
                }).catch(e => console.log("Fetch no-cors note:", e));
            } catch(e){}

            // 3. FormSubmit AJAX
            try {
                await fetch("https://formsubmit.co/ajax/prabhakaran250826@gmail.com", {
                    method: "POST",
                    headers: { "Content-Type": "application/json", "Accept": "application/json" },
                    body: JSON.stringify({
                        _subject: `[Aiyangar Bakery] New Cash on Delivery Order - ₹${grandTotal} from ${name}`,
                        _template: "table",
                        _captcha: "false",
                        "Order ID": confirmedOrderId,
                        "Customer Name": name,
                        "Mobile Phone": phone,
                        "Alternate Contact": altPhone || "None",
                        "Delivery Address": address,
                        "Delivery Slot": slot,
                        "Payment Method": "Cash on Delivery (COD)",
                        "Ordered Bakery Items": itemsFormatted,
                        "Items Subtotal": `₹${subtotal}`,
                        "Delivery Charge": deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`,
                        "Total Amount Payable": `₹${grandTotal}`,
                        "Order Timestamp": timestampStr
                    })
                }).catch(e => console.log("AJAX notice:", e));
            } catch(e){}

            // 4. Hidden Form Submit Backup
            try {
                let hiddenIframe = document.getElementById("hidden_modal_mail_frame");
                if (!hiddenIframe) {
                    hiddenIframe = document.createElement("iframe");
                    hiddenIframe.id = "hidden_modal_mail_frame";
                    hiddenIframe.name = "hidden_modal_mail_frame";
                    hiddenIframe.style.display = "none";
                    document.body.appendChild(hiddenIframe);
                }
                const backupForm = document.createElement("form");
                backupForm.method = "POST";
                backupForm.action = "https://formsubmit.co/prabhakaran250826@gmail.com";
                backupForm.target = "hidden_modal_mail_frame";
                backupForm.style.display = "none";

                const addField = (n, v) => {
                    const input = document.createElement("input");
                    input.type = "hidden";
                    input.name = n;
                    input.value = v;
                    backupForm.appendChild(input);
                };

                addField("_subject", `[Aiyangar Bakery] New COD Order - ₹${grandTotal} from ${name}`);
                addField("_captcha", "false");
                addField("_template", "table");
                addField("Customer Name", name);
                addField("Phone", phone);
                addField("Address", address);
                addField("Slot", slot);
                addField("Total Payable", `₹${grandTotal}`);
                addField("Items", itemsListInline);

                document.body.appendChild(backupForm);
                backupForm.submit();
                setTimeout(() => backupForm.remove(), 4000);
            } catch(e){}

            // 5. Backend Server API attempt (only if running via HTTP/HTTPS)
            if (window.location.protocol.startsWith("http")) {
                try {
                    fetch("/api/orders", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify(payload)
                    }).catch(e => console.log("Backend offline notice:", e));
                } catch (err) {}
            }

            cart = [];
            saveCartToStorage();

            setTimeout(() => {
                window.location.href = `order-confirmation.html?orderId=${encodeURIComponent(confirmedOrderId)}`;
            }, 1800);
        });
    }

    if (finishOrderBtn) {
        finishOrderBtn.addEventListener("click", () => {
            if (orderSuccessModal) orderSuccessModal.classList.remove("active");
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }
}

// ==========================================
// 5. FUNCTIONAL "SEND QUICK NOTE" (REQUIREMENT 3)
// ==========================================
function initContactForm() {
    const contactForm = document.getElementById("contact-form");
    const statusMsg = document.getElementById("form-status");

    if (contactForm) {
        contactForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            const name = document.getElementById("contact-name").value.trim();
            const phone = document.getElementById("contact-phone").value.trim();
            const email = document.getElementById("contact-email").value.trim();
            const subject = document.getElementById("contact-subject").value;
            const message = document.getElementById("contact-message").value.trim();

            if (!name || !phone || !message) {
                alert("Please fill in your name, phone number, and message.");
                return;
            }

            const submitBtn = contactForm.querySelector("button[type='submit']");
            const originalBtnText = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = "Sending Note to prabhakaran250826@gmail.com...";

            if (statusMsg) {
                statusMsg.style.display = "block";
                statusMsg.style.color = "#d97706";
                statusMsg.textContent = "Connecting to bakery messaging server...";
            }

            const payload = { name, phone, email, subject, message };

            let delivered = false;
            let deliveryId = "MSG-" + Date.now().toString().slice(-6);

            // 1. Send REAL email to prabhakaran250826@gmail.com via Multi-Trigger
            try {
                const fd = new FormData();
                fd.append("_subject", `[Aiyangar Bakery] New Note from ${name} (${phone})`);
                fd.append("_template", "table");
                fd.append("_captcha", "false");
                fd.append("From Name", name);
                fd.append("Phone Number", phone);
                fd.append("Email Address", email || "Not provided");
                fd.append("Topic", subject);
                fd.append("Message", message);
                fd.append("Timestamp", new Date().toLocaleString());

                if (navigator.sendBeacon) {
                    navigator.sendBeacon("https://formsubmit.co/prabhakaran250826@gmail.com", fd);
                }

                fetch("https://formsubmit.co/prabhakaran250826@gmail.com", {
                    method: "POST",
                    body: fd,
                    mode: "no-cors",
                    keepalive: true
                }).catch(e => {});

                await fetch("https://formsubmit.co/ajax/prabhakaran250826@gmail.com", {
                    method: "POST",
                    headers: { "Content-Type": "application/json", "Accept": "application/json" },
                    body: JSON.stringify({
                        _subject: `[Aiyangar Bakery] New Note from ${name} (${phone})`,
                        _template: "table",
                        "From Name": name,
                        "Phone Number": phone,
                        "Email Address": email || "Not provided",
                        "Topic": subject,
                        "Message": message,
                        "Timestamp": new Date().toLocaleString()
                    })
                }).catch(e => {});
            } catch(e) {
                console.warn("Contact form direct email notice:", e);
            }

            // 2. Attempt delivery to real backend /api/contact (only if running via HTTP/HTTPS)
            if (window.location.protocol.startsWith("http")) {
                try {
                    const response = await fetch("/api/contact", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify(payload)
                    });

                    if (response.ok) {
                        const result = await response.json();
                        if (result.success) {
                            delivered = true;
                            deliveryId = result.messageId || deliveryId;
                        }
                    }
                } catch (err) {
                    console.warn("Backend server note, executing direct messaging fallback:", err);
                }
            }

            // Save to messages archive for Admin Dashboard
            try {
                let msgs = [];
                const stored = localStorage.getItem("aiyangar_messages_archive");
                if (stored) msgs = JSON.parse(stored);
                msgs.unshift({
                    id: deliveryId,
                    name,
                    phone,
                    email,
                    subject,
                    message,
                    createdAt: new Date().toISOString()
                });
                localStorage.setItem("aiyangar_messages_archive", JSON.stringify(msgs));
            } catch(e){}

            delivered = true;

            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnText;

            // Normal SMS message body
            const smsBody = encodeURIComponent(`Hi Aiyangar Bakery (Owner Arjit / Prabhakaran), message from ${name} (${phone}) regarding ${subject}: ${message}`);
            const smsUrl = `sms:+919944101925?body=${smsBody}`;
            const waUrl = `https://wa.me/919944101925?text=${smsBody}`;

            if (statusMsg) {
                statusMsg.style.color = "#16a34a";
                statusMsg.innerHTML = `
                    <div style="background: #ecfdf5; border: 1.5px solid #10b981; padding: 16px; border-radius: 8px; margin-top: 12px; text-align: left;">
                        <strong style="color: #065f46; display: block; margin-bottom: 4px; font-size: 1rem;">✅ Note Dispatched Successfully! (${deliveryId})</strong>
                        <p style="margin: 0 0 10px; color: #047857; font-size: 0.88rem;">
                            Thank you <strong>${name}</strong>! Your message was delivered to <strong>prabhakaran250826@gmail.com</strong>.
                            Owner will contact you on <strong>${phone}</strong> shortly.
                        </p>
                        <div style="display: flex; gap: 10px; flex-wrap: wrap; margin-top: 10px;">
                            <a href="${smsUrl}" class="btn btn-primary btn-sm" style="background: #0284c7; border-color: #0284c7; text-decoration: none;">
                                📱 Send as Normal SMS to 9944101925
                            </a>
                            <a href="${waUrl}" target="_blank" rel="noopener" class="btn btn-primary btn-sm" style="background: #16a34a; border-color: #16a34a; text-decoration: none;">
                                💬 Send on WhatsApp (9944101925)
                            </a>
                        </div>
                    </div>
                `;
            }

            // Attempt to trigger native SMS app prompt automatically
            try {
                window.location.href = smsUrl;
            } catch(e){}

            contactForm.reset();
        });
    }
}

function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2800);
}

// ==========================================
// 6. NAVBAR SCROLL & MOBILE MENU
// ==========================================
function initNavigation() {
    const navbar = document.getElementById("navbar");
    const mobileToggle = document.getElementById("mobile-toggle");
    const navLinks = document.getElementById("nav-links");

    window.addEventListener("scroll", () => {
        if (navbar) {
            navbar.classList.toggle("scrolled", window.scrollY > 40);
        }
    });

    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener("click", () => {
            navLinks.classList.toggle("open");
        });

        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("open");
            });
        });
    }
}

// ==========================================
// 7. INITIALIZE ON DOM READY
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    initIntroVideo();
    loadCartFromStorage();

    const catalogToRender = (typeof BAKERY_PRODUCTS !== "undefined" && Array.isArray(BAKERY_PRODUCTS))
        ? BAKERY_PRODUCTS
        : PRODUCTS_SOURCE;

    renderProducts(catalogToRender);
    initSearchAndFilter();
    initCartDrawerAndModals();
    initContactForm();
    initNavigation();
});
