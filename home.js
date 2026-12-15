const DEFAULT_MENU = [
    {category:"Tacos", name:"Beef Taco", description:"Seasoned ground beef with lettuce, cheese, and salsa.", price:3.50, image:"images/beeftaco.webp"},
    {category:"Tacos", name:"Chicken Taco", description:"Grilled marinated chicken with cilantro and onions.", price:3.00, image:"images/chickentaco.jpg"},
    {category:"Tacos", name:"Steak Taco", description:"Tender carne asada steak with pico de gallo.", price:4.00, image:"images/taco.jpg"},

    {category:"Quesadillas", name:"Cheese Quesadilla", description:"Melted Monterey Jack and cheddar in a flour tortilla.", price:8.00, image:"images/quesadilla.jpg"},
    {category:"Quesadillas", name:"Chicken Quesadilla", description:"Grilled chicken and melted cheese served with sour cream.", price:10.00, image:"images/chickenquesadilla.webp"},
    {category:"Quesadillas", name:"Steak Quesadilla", description:"Chargrilled steak and three-cheese blend.", price:12.00, image:"images/steakquesadilla.webp"},

    {category:"Burritos", name:"Beef Burrito", description:"Loaded with seasoned beef, rice, beans, and queso.", price:10.50, image:"images/burrito.webp"},
    {category:"Burritos", name:"Chicken Burrito", description:"Grilled chicken, cilantro-lime rice, black beans, and salsa.", price:11.00, image:"images/chickenburrito.jpg"},
    {category:"Burritos", name:"Steak Burrito", description:"Steak, rice, pinto beans, guacamole, and sour cream.", price:12.50, image:"images/steakburrito.jpg"},

    {category:"Appetizers", name:"Beef Nachos", description:"Crispy tortilla chips topped with beef, queso, and jalapenos.", price:10.00, image:"images/beefnachos.webp"},
    {category:"Appetizers", name:"Loaded Chicken Nachos", description:"Tortilla chips piled high with chicken, beans, and pico.", price:12.00, image:"images/loadedchickenachos.webp"},
    {category:"Appetizers", name:"Guacamole & Chips", description:"Freshly mashed avocados with warm house-made chips.", price:7.00, image:"images/guacamole&chips.webp"},
    {category:"Appetizers", name:"Mexican Street Corn", description:"Grilled corn coated in cotija cheese, lime, and chili powder.", price:5.50, image:"images/mexicanstreetcorn.webp"},

    {category:"Rice Bowls", name:"Mexican Rice Bowl", description:"Cilantro rice, black beans, fajita veggies, and salsa.", price:9.50, image:"images/rice-bowl.png"},

    {category:"Fajitas", name:"Chicken Fajitas", description:"Sizzling chicken with bell peppers, onions, and warm tortillas.", price:14.00, image:"images/fajitas.webp"},
    {category:"Fajitas", name:"Steak Fajitas", description:"Sizzling steak strips with sautéed peppers and onions.", price:16.00, image:"images/fajitas.webp"},

    {category:"Combo Meals", name:"Combo Plate (Taco, Burrito & Rice)", description:"One beef taco, one chicken burrito, and Mexican rice.", price:15.00, image:"images/combo.jpg"},

    {category:"Enchiladas", name:"Beef Enchiladas (3)", description:"Three beef enchiladas smothered in red enchilada sauce.", price:13.00, image:"images/enchiladas.jpg"},
    {category:"Enchiladas", name:"Chicken Enchiladas (3)", description:"Three shredded chicken enchiladas with green tomatillo sauce.", price:13.50, image:"images/chickenenchiladas.jpg"},

    {category:"Desserts", name:"Churros (2)", description:"Warm cinnamon-sugar churros with chocolate dipping sauce.", price:5.00, image:"images/churros.jpg"}
];

const DEFAULT_MEAL_DEAL = {
    title: "Family Fiesta Meal Deal",
    description: "Includes 4 Tacos, 2 Burritos, Large Guacamole & Chips, and 4 Churros.",
    price: 34.99,
    active: true
};

let menu = JSON.parse(localStorage.getItem("azteca_menu"));
if (!menu || menu.length === 0) {
    menu = DEFAULT_MENU;
    localStorage.setItem("azteca_menu", JSON.stringify(menu));
}

let mealDeal = JSON.parse(localStorage.getItem("azteca_meal_deal")) || DEFAULT_MEAL_DEAL;
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let toastTimer;

const orderTypeSelect = document.getElementById("orderType");
if (orderTypeSelect) {
    orderTypeSelect.addEventListener("change", function() {
        const addressGroup = document.getElementById("address-group");
        addressGroup.style.display = this.value === "Delivery" ? "block" : "none";
    });
}

displayMealDeal();
displayMenu();
displayCart();

function displayMealDeal() {
    const section = document.getElementById("meal-deal-section");
    if (!section) return;

    if (!mealDeal.active) {
        section.style.display = "none";
        return;
    }

    section.style.display = "block";
    document.getElementById("deal-title").textContent = mealDeal.title;
    document.getElementById("deal-description").textContent = mealDeal.description;
    document.getElementById("deal-price").textContent = Number(mealDeal.price).toFixed(2);
}

function addMealDealToCart() {
    addToCart(`Meal Deal: ${mealDeal.title}`, Number(mealDeal.price));
}

function displayMenu() {
    const menuDiv = document.getElementById("menu");
    menuDiv.innerHTML = "";

    const categories = [...new Set(menu.map(item => item.category))];

    categories.forEach(category => {
        let section = `<div class="category"><h2>${category}</h2>`;

        menu.filter(item => item.category === category).forEach(item => {
            const safeName = item.name.replace(/'/g, "\\'");
            const imgSrc = item.image || "download.webp";
            const desc = item.description ? `<p class="item-desc">${item.description}</p>` : "";

            section += `
                <div class="menu-item">
                    <img src="${imgSrc}" alt="${item.name}" onerror="this.src='download.webp'">
                    <h4>${item.name}</h4>
                    ${desc}
                    <p><strong>$${Number(item.price).toFixed(2)}</strong></p>
                    <button onclick="addToCart('${safeName}', ${Number(item.price)})">Add</button>
                </div>
            `;
        });

        section += "</div>";
        menuDiv.innerHTML += section;
    });
}

function showAddedToast(itemName) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = `"${itemName}" added to cart!`;
    toast.classList.add("show");

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2200);
}

function addToCart(name, price) {
    const existing = cart.find(item => item.name === name);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({name: name, price: price, quantity: 1});
    }

    saveCart();
    showAddedToast(name);
}

function displayCart() {
    const cartDiv = document.getElementById("cart");
    cartDiv.innerHTML = "";
    let subtotal = 0;

    if (cart.length === 0) {
        cartDiv.innerHTML = "<p>Your cart is empty.</p>";
    }

    cart.forEach((item, index) => {
        subtotal += item.price * item.quantity;
        cartDiv.innerHTML += `
            <p>
                <strong>${item.name}</strong> ($${item.price.toFixed(2)}) x ${item.quantity}
                <button onclick="increase(${index})">+</button>
                <button onclick="decrease(${index})">-</button>
                <button onclick="removeItem(${index})">Remove</button>
            </p>
        `;
    });

    document.getElementById("subtotal").textContent = subtotal.toFixed(2);
}

function increase(index) {
    cart[index].quantity++;
    saveCart();
}

function decrease(index) {
    if (cart[index].quantity > 1) {
        cart[index].quantity--;
    } else {
        cart.splice(index, 1);
    }
    saveCart();
}

function removeItem(index) {
    cart.splice(index, 1);
    saveCart();
}

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}

function toggleCardFields() {
    const payment = document.getElementById("paymentMethod").value;
    const cardBox = document.getElementById("card-details");
    cardBox.style.display = payment === "Card" ? "block" : "none";
}

function checkout() {
    const customer = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const email = document.getElementById("customerEmail").value.trim();
    const orderType = document.getElementById("orderType").value;
    const address = document.getElementById("customerAddress").value.trim();
    const payment = document.getElementById("paymentMethod").value;

    if (cart.length === 0) {
        alert("Add something to your cart first.");
        return;
    }

    if (!customer || !phone || !email) {
        alert("Please fill out your Name, Phone Number, and Email Address before checking out.");
        return;
    }

    if (orderType === "Delivery" && !address) {
        alert("Please enter your delivery address.");
        return;
    }

    let paymentSummary = payment;

    if (payment === "Card") {
        const cardName = document.getElementById("cardName").value.trim();
        const cardNumber = document.getElementById("cardNumber").value.replace(/\s+/g, "");
        const cardExpiry = document.getElementById("cardExpiry").value.trim();
        const cardCvv = document.getElementById("cardCvv").value.trim();

        if (!cardName || !cardNumber || !cardExpiry || !cardCvv) {
            alert("Please fill out all required Card Information fields.");
            return;
        }

        if (!/^\d{13,19}$/.test(cardNumber)) {
            alert("Please enter a valid 13 to 19 digit card number.");
            return;
        }

        if (!/^\d{2}\/\d{2}$/.test(cardExpiry)) {
            alert("Please enter a valid expiration date (MM/YY).");
            return;
        }

        if (!/^\d{3,4}$/.test(cardCvv)) {
            alert("Please enter a valid 3 or 4 digit CVV.");
            return;
        }

        paymentSummary = `Card ending in ${cardNumber.slice(-4)}`;
    }

    let subtotal = 0;
    cart.forEach(item => subtotal += item.price * item.quantity);

    const tip = Math.max(0, Number(document.getElementById("tip").value) || 0);
    const total = subtotal + tip;
    const orderID = "AZ" + Math.floor(1000 + Math.random() * 9000);

    let receipt = `
        <h3>Order Confirmation</h3>
        <p><strong>Order ID:</strong> ${orderID}</p>
        <p><strong>Customer:</strong> ${customer} (${phone} | ${email})</p>
        <p><strong>Order Type:</strong> ${orderType}${orderType === "Delivery" ? ` - ${address}` : ""}</p>
        <p><strong>Payment Method:</strong> ${paymentSummary}</p>
        <p><strong>Subtotal:</strong> $${subtotal.toFixed(2)}</p>
        <p><strong>Tip:</strong> $${tip.toFixed(2)}</p>
        <p><strong>Total:</strong> $${total.toFixed(2)}</p>
        <p><strong>Estimated Prep Time:</strong> 15-20 Minutes</p>
        <h4>Items Ordered</h4><ul>
    `;

    cart.forEach(item => {
        receipt += `<li>${item.name} x ${item.quantity}</li>`;
    });
    receipt += "</ul>";

    document.getElementById("receipt").innerHTML = receipt;
    let orders = JSON.parse(localStorage.getItem("orders")) || [];
    orders.push({
        orderID: orderID,
        customer: `${customer} (${phone})`,
        orderType: orderType,
        items: cart.map(item => `${item.name} x ${item.quantity}`),
        total: total,
        payment: paymentSummary
    });
    localStorage.setItem("orders", JSON.stringify(orders));

    cart = [];
    saveCart();
    document.getElementById("customerName").value = "";
    document.getElementById("customerPhone").value = "";
    document.getElementById("customerEmail").value = "";
    document.getElementById("customerAddress").value = "";
    document.getElementById("cardName").value = "";
    document.getElementById("cardNumber").value = "";
    document.getElementById("cardExpiry").value = "";
    document.getElementById("cardCvv").value = "";
}