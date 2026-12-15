const menu = [

{category:"Tacos", name:"Beef Taco", price:3.50, image:"images/beeftaco.webp"},
{category:"Tacos", name:"Chicken Taco", price:3.00, image:"images/chickentaco.jpg"},
{category:"Tacos", name:"Steak Taco", price:4.00, image:"images/taco.jpg"},

{category:"Quesadillas", name:"Cheese Quesadilla", price:8.00, image:"images/quesadilla.jpg"},
{category:"Quesadillas", name:"Chicken Quesadilla", price:10.00, image:"images/chickenquesadilla.webp"},
{category:"Quesadillas", name:"Steak Quesadilla", price:12.00, image:"images/steakquesadilla.webp"},

{category:"Burritos", name:"Beef Burrito", price:10.50, image:"images/burrito.webp"},
{category:"Burritos", name:"Chicken Burrito", price:11.00, image:"images/chickenburrito.jpg"},
{category:"Burritos", name:"Steak Burrito", price:12.50, image:"images/steakburrito.jpg"},

{category:"Appetizers", name:"Beef Nachos", price:10.00, image:"images/beefnachos.webp"},
{category:"Appetizers", name:"Loaded Chicken Nachos", price:12.00, image:"images/loadedchickenachos.webp"},
{category:"Appetizers", name:"Guacamole & Chips", price:7.00, image:"images/guacamole&chips.webp"},
{category:"Appetizers", name:"Mexican Street Corn", price:5.50, image:"images/mexicanstreetcorn.webp"},

{category:"Rice Bowls", name:"Mexican Rice Bowl", price:9.50, image:"images/rice-bowl.png"},

{category:"Fajitas", name:"Chicken Fajitas", price:14.00, image:"images/fajitas.webp"},
{category:"Fajitas", name:"Steak Fajitas", price:16.00, image:"images/fajitas.webp"},

{category:"Combo Meals", name:"Combo Plate (Taco, Burrito & Rice)", price:15.00, image:"images/combo.jpg"},

{category:"Enchiladas", name:"Beef Enchiladas (3)", price:13.00, image:"images/enchiladas.jpg"},
{category:"Enchiladas", name:"Chicken Enchiladas (3)", price:13.50, image:"images/chickenenchiladas.jpg"},

{category:"Desserts", name:"Churros (2)", price:5.00, image:"images/churros.jpg"}

];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

displayMenu();
displayCart();

function displayMenu() {

    const menuDiv = document.getElementById("menu");
    menuDiv.innerHTML = "";

    const categories = [...new Set(menu.map(item => item.category))];

    categories.forEach(category => {

        let section = `
        <div class="category">
        <h2>${category}</h2>
        `;

        menu
            .filter(item => item.category === category)
            .forEach(item => {

                section += `
                <div class="menu-item">
                    <img src="${item.image}" alt="${item.name}">
                    <h4>${item.name}</h4>
                    <p>$${item.price.toFixed(2)}</p>
                    <button onclick="addToCart('${item.name}', ${item.price})">
                        Add
                    </button>
                </div>
                `;
            });

        section += "</div>";

        menuDiv.innerHTML += section;
    });
}

function addToCart(name, price) {

    const existing = cart.find(item => item.name === name);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    saveCart();
}

function displayCart() {

    const cartDiv = document.getElementById("cart");

    cartDiv.innerHTML = "";

    let subtotal = 0;

    cart.forEach((item, index) => {

        subtotal += item.price * item.quantity;

        cartDiv.innerHTML += `
        <p>
        ${item.name} x ${item.quantity}

        <button onclick="increase(${index})">+</button>
        <button onclick="decrease(${index})">-</button>
        <button onclick="removeItem(${index})">Remove</button>
        </p>
        `;
    });

    document.getElementById("subtotal").textContent =
        subtotal.toFixed(2);
}

function increase(index) {
    cart[index].quantity++;
    saveCart();
}

function decrease(index) {

    if (cart[index].quantity > 1) {
        cart[index].quantity--;
    }

    saveCart();
}

function removeItem(index) {
    cart.splice(index, 1);
    saveCart();
}

function saveCart() {

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    displayCart();
}

function checkout() {

    const customer =
        document.getElementById("customerName").value;

    if (customer === "") {
        alert("Enter customer name.");
        return;
    }

    let subtotal = 0;

    cart.forEach(item => {
        subtotal += item.price * item.quantity;
    });

    const tip =
        Number(document.getElementById("tip").value);

    const payment =
        document.getElementById("paymentMethod").value;

    const total = subtotal + tip;

    const orderID =
        "AZ" + Math.floor(Math.random() * 10000);

    let receipt = `
    <h3>Order Confirmation</h3>

    <p><strong>Order ID:</strong> ${orderID}</p>

    <p><strong>Customer:</strong> ${customer}</p>

    <p><strong>Payment Method:</strong> ${payment}</p>

    <p><strong>Tip:</strong> $${tip.toFixed(2)}</p>

    <p><strong>Total:</strong> $${total.toFixed(2)}</p>

    <p><strong>Estimated Prep Time:</strong> 15-20 Minutes</p>

    <h4>Items Ordered</h4>
    <ul>
    `;

    cart.forEach(item => {
        receipt += `
        <li>${item.name} x ${item.quantity}</li>
        `;
    });

    receipt += "</ul>";

    document.getElementById("receipt").innerHTML = receipt;

    document.getElementById("dashboard").innerHTML += `
    <p>
        Order ID: ${orderID}<br>
        Customer: ${customer}<br>
        Total: $${total.toFixed(2)}
    </p>
    <hr>
    `;

    cart = [];

    saveCart();
}