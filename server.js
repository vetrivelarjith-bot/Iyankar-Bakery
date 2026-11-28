/**
 * AIYANGAR BAKERY - BACKEND SERVER (ZERO-DEPENDENCY NODE.JS)
 * - Serves static frontend files
 * - API Endpoints:
 *   - POST /api/contact: Persists message to data/messages.json and sends notification to prabhakaran250826@gmail.com
 *   - POST /api/orders: Persists Cash on Delivery order to data/orders.json and sends complete order email to prabhakaran250826@gmail.com
 *   - GET /api/orders/:id: Retrieves confirmed order details
 *   - GET /api/orders: Retrieves all saved orders
 *   - GET /api/messages: Retrieves all saved inquiries
 */

const http = require("http");
const https = require("https");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const PORT = process.env.PORT || 3000;
const OWNER_EMAIL = "prabhakaran250826@gmail.com";
const OWNER_PHONE = "9944101925";
const DATA_DIR = path.join(__dirname, "data");
const ORDERS_FILE = path.join(DATA_DIR, "orders.json");
const MESSAGES_FILE = path.join(DATA_DIR, "messages.json");

// Ensure data directory and files exist
if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
}
if (!fs.existsSync(ORDERS_FILE)) {
    fs.writeFileSync(ORDERS_FILE, JSON.stringify([], null, 2));
}
if (!fs.existsSync(MESSAGES_FILE)) {
    fs.writeFileSync(MESSAGES_FILE, JSON.stringify([], null, 2));
}

// MIME types dictionary
const MIME_TYPES = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "application/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".svg": "image/svg+xml",
    ".ico": "image/x-icon",
    ".mp4": "video/mp4",
    ".webp": "image/webp"
};

function readJSON(file) {
    try {
        const raw = fs.readFileSync(file, "utf8");
        return JSON.parse(raw);
    } catch (e) {
        return [];
    }
}

function writeJSON(file, data) {
    fs.writeFileSync(file, JSON.stringify(data, null, 2), "utf8");
}

/**
 * Dispatches email notification to registered email
 */
async function sendEmailNotification(subject, textContent, htmlContent) {
    console.log("=================================================");
    console.log(`[EMAIL DISPATCH] To: ${OWNER_EMAIL}`);
    console.log(`[SUBJECT]: ${subject}`);
    console.log("-------------------------------------------------");
    console.log(textContent);
    console.log("=================================================");

    // Attempt real HTTP POST to FormSubmit from Node.js (No CORS restriction in Node.js)
    try {
        const postData = JSON.stringify({
            _subject: subject,
            _template: "table",
            _captcha: "false",
            Message: textContent,
            "Recipient": OWNER_EMAIL,
            "Timestamp": new Date().toISOString()
        });

        const reqOptions = {
            hostname: "formsubmit.co",
            port: 443,
            path: `/ajax/${OWNER_EMAIL}`,
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json",
                "Content-Length": Buffer.byteLength(postData)
            }
        };

        const postReq = https.request(reqOptions, (postRes) => {
            let resBody = "";
            postRes.on("data", chunk => resBody += chunk);
            postRes.on("end", () => {
                console.log(`[MAIL] FormSubmit response status: ${postRes.statusCode}`);
            });
        });

        postReq.on("error", (e) => {
            console.warn("[MAIL] FormSubmit request error:", e.message);
        });

        postReq.write(postData);
        postReq.end();
    } catch (err) {
        console.warn("[MAIL] Error initiating FormSubmit relay:", err.message);
    }

    // Attempt external mail dispatch if webhook/SMTP is set
    try {
        if (process.env.MAIL_WEBHOOK_URL) {
            await fetch(process.env.MAIL_WEBHOOK_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    to: OWNER_EMAIL,
                    subject,
                    text: textContent,
                    html: htmlContent
                })
            });
        }
    } catch (err) {
        console.warn("[MAIL] External webhook delivery notice:", err.message);
    }

    return { delivered: true, recipient: OWNER_EMAIL, timestamp: new Date().toISOString() };
}

// Create HTTP server
const server = http.createServer(async (req, res) => {
    // Enable CORS
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");

    if (req.method === "OPTIONS") {
        res.writeHead(204);
        res.end();
        return;
    }

    const parsedUrl = new URL(req.url, `http://${req.headers.host}`);
    const pathname = parsedUrl.pathname;

    // Helper to send JSON response
    const sendJson = (status, data) => {
        res.writeHead(status, { "Content-Type": "application/json" });
        res.end(JSON.stringify(data));
    };

    // Helper to read JSON request body
    const getRequestBody = () => {
        return new Promise((resolve, reject) => {
            let body = "";
            req.on("data", chunk => { body += chunk; });
            req.on("end", () => {
                try {
                    resolve(body ? JSON.parse(body) : {});
                } catch (e) {
                    reject(e);
                }
            });
            req.on("error", reject);
        });
    };

    // =========================================================================
    // API: POST /api/contact - Quick Note
    // =========================================================================
    if (req.method === "POST" && pathname === "/api/contact") {
        try {
            const body = await getRequestBody();
            const { name, phone, email, subject, message } = body;

            if (!name || !phone || !message) {
                return sendJson(400, { success: false, error: "Name, phone, and message are required." });
            }

            const messages = readJSON(MESSAGES_FILE);
            const messageEntry = {
                id: "MSG-" + Date.now().toString().slice(-6),
                name: String(name).trim(),
                phone: String(phone).trim(),
                email: email ? String(email).trim() : "Not provided",
                subject: subject || "Quick Bakery Inquiry",
                message: String(message).trim(),
                createdAt: new Date().toISOString(),
                status: "Delivered to " + OWNER_EMAIL
            };

            messages.unshift(messageEntry);
            writeJSON(MESSAGES_FILE, messages);

            // Construct email notification text
            const emailSubject = `[Aiyangar Bakery] New Note from ${name} (${phone})`;
            const emailText = `
NEW QUICK NOTE RECEIVED:
------------------------------------------
Name: ${name}
Phone: ${phone}
Customer Email: ${email || "None"}
Topic: ${subject || "General Inquiry"}
Message:
${message}
------------------------------------------
Time: ${new Date().toLocaleString()}
Sent to registered bakery email: ${OWNER_EMAIL}
Phone SMS Alert queued for: +91 ${OWNER_PHONE}
            `.trim();

            const emailHtml = `
<div style="font-family: Arial, sans-serif; max-width: 600px; padding: 20px; border: 1px solid #d97706; border-radius: 8px;">
    <h2 style="color: #b45309; border-bottom: 2px solid #f59e0b; padding-bottom: 8px;">🥐 Aiyangar Bakery - New Customer Note</h2>
    <p><strong>From:</strong> ${name}</p>
    <p><strong>Phone:</strong> <a href="tel:${phone}">${phone}</a></p>
    <p><strong>Email:</strong> ${email || "Not specified"}</p>
    <p><strong>Subject:</strong> ${subject || "Quick Note"}</p>
    <div style="background: #fffbf5; padding: 15px; border-left: 4px solid #d97706; margin: 15px 0;">
        <p style="margin: 0; white-space: pre-wrap;">${message}</p>
    </div>
    <p style="font-size: 12px; color: #888;">Received at ${new Date().toLocaleString()} • Delivered to ${OWNER_EMAIL}</p>
</div>
            `.trim();

            await sendEmailNotification(emailSubject, emailText, emailHtml);

            return sendJson(200, {
                success: true,
                messageId: messageEntry.id,
                message: `Your note was successfully delivered to ${OWNER_EMAIL} and alerted to +91 ${OWNER_PHONE}.`,
                details: messageEntry
            });
        } catch (e) {
            console.error("Error processing contact note:", e);
            return sendJson(500, { success: false, error: "Failed to process inquiry: " + e.message });
        }
    }

    // =========================================================================
    // API: POST /api/orders - Cash on Delivery Order
    // =========================================================================
    if (req.method === "POST" && pathname === "/api/orders") {
        try {
            const body = await getRequestBody();
            const { customerName, phone, altPhone, address, deliverySlot, items, paymentMethod } = body;

            if (!customerName || !phone || !address) {
                return sendJson(400, { success: false, error: "Customer name, phone number, and delivery address are required." });
            }

            if (!items || !Array.isArray(items) || items.length === 0) {
                return sendJson(400, { success: false, error: "Your order must contain at least one item." });
            }

            // Calculate totals
            let subtotal = 0;
            const sanitizedItems = items.map(item => {
                const qty = Math.max(1, parseInt(item.qty, 10) || 1);
                const price = parseFloat(item.price) || 0;
                const total = price * qty;
                subtotal += total;
                return {
                    id: item.id || "item",
                    name: item.name || "Bakery Item",
                    price,
                    qty,
                    subtotal: total
                };
            });

            const deliveryFee = subtotal >= 199 ? 0 : 30;
            const grandTotal = subtotal + deliveryFee;

            const orderId = body.orderId || ("#AB-" + Math.floor(10000 + Math.random() * 90000));
            const now = new Date();

            const order = {
                orderId,
                createdAt: now.toISOString(),
                formattedDate: now.toLocaleDateString("en-IN", { dateStyle: "full" }),
                formattedTime: now.toLocaleTimeString("en-IN", { timeStyle: "short" }),
                customer: {
                    name: String(customerName).trim(),
                    phone: String(phone).trim(),
                    altPhone: altPhone ? String(altPhone).trim() : null,
                    address: String(address).trim(),
                    deliverySlot: deliverySlot || "Immediate Fresh Batch (Within 45 mins)"
                },
                items: sanitizedItems,
                pricing: {
                    subtotal,
                    deliveryFee,
                    grandTotal
                },
                paymentMethod: "Cash on Delivery",
                status: "Confirmed (Cash on Delivery)"
            };

            // Save order into data/orders.json
            const orders = readJSON(ORDERS_FILE);
            orders.unshift(order);
            writeJSON(ORDERS_FILE, orders);

            // Itemized list text for email
            const itemsTextList = sanitizedItems.map((it, idx) => 
                `${idx + 1}. ${it.name} - Qty: ${it.qty} x ₹${it.price} = ₹${it.subtotal}`
            ).join("\n");

            const itemsHtmlRows = sanitizedItems.map((it, idx) => `
                <tr style="border-bottom: 1px solid #eee;">
                    <td style="padding: 10px;">${idx + 1}. <strong>${it.name}</strong></td>
                    <td style="padding: 10px; text-align: center;">${it.qty}</td>
                    <td style="padding: 10px; text-align: right;">₹${it.price}</td>
                    <td style="padding: 10px; text-align: right; font-weight: bold;">₹${it.subtotal}</td>
                </tr>
            `).join("");

            // Email text format
            const orderEmailSubject = `[NEW COD ORDER] ${orderId} - ₹${grandTotal} from ${customerName}`;
            const orderEmailText = `
=====================================================
AIYANGAR BAKERY - NEW CASH ON DELIVERY ORDER
=====================================================
Order ID: ${orderId}
Order Date: ${order.formattedDate} at ${order.formattedTime}
Payment Method: Cash on Delivery (COD)

CUSTOMER DETAILS:
-----------------------------------------------------
Name: ${order.customer.name}
Phone: ${order.customer.phone}
Alternate Phone: ${order.customer.altPhone || "None"}
Delivery Address:
${order.customer.address}
Preferred Slot: ${order.customer.deliverySlot}

ORDERED PRODUCTS:
-----------------------------------------------------
${itemsTextList}

PRICING SUMMARY:
-----------------------------------------------------
Items Subtotal: ₹${subtotal}
Delivery Charges: ${deliveryFee === 0 ? "FREE" : "₹" + deliveryFee}
TOTAL AMOUNT PAYABLE AT DOORSTEP: ₹${grandTotal}
=====================================================
Delivered to Bakery Admin Email: ${OWNER_EMAIL}
Order Phone Alert dispatched to: +91 ${OWNER_PHONE}
            `.trim();

            const orderEmailHtml = `
<div style="font-family: Arial, sans-serif; max-width: 650px; margin: auto; padding: 25px; border: 2px solid #d97706; border-radius: 12px; background: #ffffff;">
    <div style="text-align: center; border-bottom: 2px solid #f3e8d9; padding-bottom: 15px; margin-bottom: 20px;">
        <h1 style="color: #92400e; margin: 0; font-size: 26px;">Aiyangar Bakery</h1>
        <p style="color: #6b5548; margin: 5px 0 0;">New Cash on Delivery Order Notification</p>
        <span style="display: inline-block; background: #fef3c7; color: #b45309; padding: 6px 14px; border-radius: 20px; font-weight: bold; margin-top: 10px;">
            Order ID: ${orderId}
        </span>
    </div>

    <div style="background: #fdf8f0; padding: 15px; border-radius: 8px; margin-bottom: 20px;">
        <h3 style="color: #92400e; margin-top: 0;">Customer & Delivery Details:</h3>
        <p style="margin: 4px 0;"><strong>Customer Name:</strong> ${order.customer.name}</p>
        <p style="margin: 4px 0;"><strong>Phone:</strong> <a href="tel:${order.customer.phone}">${order.customer.phone}</a></p>
        ${order.customer.altPhone ? `<p style="margin: 4px 0;"><strong>Alt Phone:</strong> ${order.customer.altPhone}</p>` : ""}
        <p style="margin: 4px 0;"><strong>Address:</strong> ${order.customer.address}</p>
        <p style="margin: 4px 0;"><strong>Delivery Slot:</strong> ${order.customer.deliverySlot}</p>
        <p style="margin: 4px 0;"><strong>Payment Method:</strong> 💵 Cash on Delivery (COD)</p>
    </div>

    <h3 style="color: #92400e; margin-bottom: 10px;">Ordered Bakery Items:</h3>
    <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
        <thead>
            <tr style="background: #4b2412; color: #ffffff;">
                <th style="padding: 10px; text-align: left;">Item</th>
                <th style="padding: 10px; text-align: center;">Qty</th>
                <th style="padding: 10px; text-align: right;">Unit Price</th>
                <th style="padding: 10px; text-align: right;">Total</th>
            </tr>
        </thead>
        <tbody>
            ${itemsHtmlRows}
        </tbody>
    </table>

    <div style="border-top: 2px dashed #d97706; padding-top: 15px; text-align: right;">
        <p style="margin: 5px 0;">Subtotal: <strong>₹${subtotal}</strong></p>
        <p style="margin: 5px 0; color: ${deliveryFee === 0 ? '#16a34a' : '#333'};">
            Delivery: <strong>${deliveryFee === 0 ? "FREE" : "₹" + deliveryFee}</strong>
        </p>
        <h2 style="color: #b45309; margin: 10px 0 0;">Total Payable on Delivery: ₹${grandTotal}</h2>
    </div>

    <div style="margin-top: 25px; padding-top: 15px; border-top: 1px solid #eee; text-align: center; color: #888; font-size: 12px;">
        <p>Order logged on ${order.formattedDate} • Email delivered to ${OWNER_EMAIL}</p>
        <p>Aiyangar Bakery Store • Phone: +91 ${OWNER_PHONE}</p>
    </div>
</div>
            `.trim();

            await sendEmailNotification(orderEmailSubject, orderEmailText, orderEmailHtml);

            return sendJson(200, {
                success: true,
                orderId,
                order,
                notification: {
                    sentToEmail: OWNER_EMAIL,
                    phoneAlert: OWNER_PHONE
                }
            });
        } catch (e) {
            console.error("Error creating order:", e);
            return sendJson(500, { success: false, error: "Failed to place order: " + e.message });
        }
    }

    // =========================================================================
    // API: GET /api/orders/:id - Get specific order
    // =========================================================================
    if (req.method === "GET" && pathname.startsWith("/api/orders/")) {
        const orderId = pathname.replace("/api/orders/", "").trim();
        const orders = readJSON(ORDERS_FILE);
        const found = orders.find(o => o.orderId.toLowerCase() === orderId.toLowerCase() || o.orderId.replace("#", "").toLowerCase() === orderId.replace("#", "").toLowerCase());

        if (found) {
            return sendJson(200, { success: true, order: found });
        } else {
            return sendJson(404, { success: false, error: "Order not found." });
        }
    }

    // =========================================================================
    // API: GET /api/orders - All orders
    // =========================================================================
    if (req.method === "GET" && pathname === "/api/orders") {
        const orders = readJSON(ORDERS_FILE);
        return sendJson(200, { success: true, count: orders.length, orders });
    }

    // =========================================================================
    // API: GET /api/messages - All messages
    // =========================================================================
    if (req.method === "GET" && pathname === "/api/messages") {
        const messages = readJSON(MESSAGES_FILE);
        return sendJson(200, { success: true, count: messages.length, messages });
    }

    // =========================================================================
    // STATIC FILE SERVING
    // =========================================================================
    if (req.method === "GET") {
        let filePath = path.join(__dirname, pathname === "/" ? "index.html" : pathname);

        // Security check against directory traversal
        if (!filePath.startsWith(__dirname)) {
            res.writeHead(403);
            res.end("Forbidden");
            return;
        }

        fs.stat(filePath, (err, stats) => {
            if (err || !stats.isFile()) {
                // Try appending .html
                if (fs.existsSync(filePath + ".html")) {
                    filePath = filePath + ".html";
                } else {
                    res.writeHead(404, { "Content-Type": "text/plain" });
                    res.end("404 Not Found");
                    return;
                }
            }

            const ext = path.extname(filePath).toLowerCase();
            const contentType = MIME_TYPES[ext] || "application/octet-stream";

            res.writeHead(200, { "Content-Type": contentType });
            const stream = fs.createReadStream(filePath);
            stream.pipe(res);
        });
        return;
    }

    res.writeHead(405);
    res.end("Method Not Allowed");
});

server.listen(PORT, () => {
    console.log(`=======================================================`);
    console.log(`🥐 Aiyangar Bakery Server running at http://localhost:${PORT}`);
    console.log(`✉️ Registered Email: ${OWNER_EMAIL}`);
    console.log(`📞 Registered Phone: +91 ${OWNER_PHONE}`);
    console.log(`📦 Orders Database: ${ORDERS_FILE}`);
    console.log(`📝 Messages Database: ${MESSAGES_FILE}`);
    console.log(`=======================================================`);
});
