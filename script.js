
// Manager login information
const managerUsername = "manager";
const managerPassword = "azteca123";

// Starting restaurant menu
let menuItems = JSON.parse(localStorage.getItem("menuItems")) || [
    {
        name: "Steak Tacos",
        description: "Three steak tacos with fresh toppings.",
        price: 14.99
    },
    {
        name: "Chicken Burrito",
        description: "Chicken, rice, beans and cheese.",
        price: 12.99
    },
    {
        name: "Cheese Quesadilla",
        description: "Grilled tortilla filled with cheese.",
        price: 9.99
    }
];

// Get customer orders
let orders = JSON.parse(localStorage.getItem("orders")) || [];

// Manager login
function managerLogin() {

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username === managerUsername &&
        password === managerPassword) {

        document.getElementById("login-section").style.display = "none";

        document.getElementById("dashboard").style.display = "block";

        displayMenu();
        displayOrders();

    } else {

        document.getElementById("login-message").innerText =
            "Incorrect username or password!";
    }
}

// Manager logout
function managerLogout() {

    document.getElementById("dashboard").style.display = "none";

    document.getElementById("login-section").style.display = "block";

    document.getElementById("username").value = "";
    document.getElementById("password").value = "";
}

// Save menu changes
function saveMenu() {

    localStorage.setItem("menuItems", JSON.stringify(menuItems));

}

// Add a new menu item
function addItem() {

    let name = document.getElementById("item-name").value;
    let description = document.getElementById("item-description").value;
    let price = Number(document.getElementById("item-price").value);

    if (name === "" || description === "" ||
        document.getElementById("item-price").value === "" ||
        !Number.isFinite(price) || price <= 0) {

        alert("Please enter a valid name, description and price.");
        return;
    }

    let newItem = {
        name: name,
        description: description,
        price: price
    };

    menuItems.push(newItem);

    saveMenu();

    displayMenu();

    document.getElementById("item-name").value = "";
    document.getElementById("item-description").value = "";
    document.getElementById("item-price").value = "";

}

// Display menu items
function displayMenu() {

    let menuList = document.getElementById("menu-list");

    menuList.innerHTML = "";

    menuItems.forEach(function(item, index) {

        menuList.innerHTML += `
            <div class="menu-item">

                <h3>${item.name}</h3>

                <p>${item.description}</p>

                <h4>$${Number(item.price).toFixed(2)}</h4>

                <button onclick="editPrice(${index})">
                    Edit Price
                </button>

                <button onclick="deleteItem(${index})">
                    Delete Item
                </button>

            </div>
        `;

    });

}

// Edit menu item price
function editPrice(index) {

    let newPrice = prompt("Enter the new price:");

    if (newPrice === null || newPrice.trim() === "") {
        return;
    }

    let price = Number(newPrice);

    if (!Number.isFinite(price) || price <= 0) {
        alert("Please enter a valid price.");
        return;
    }

    menuItems[index].price = price;

    saveMenu();

    displayMenu();

}

// Delete menu item
function deleteItem(index) {

    let answer = confirm("Are you sure you want to delete this item?");

    if (answer) {

        menuItems.splice(index, 1);

        saveMenu();

        displayMenu();

    }

}

// Display incoming customer orders
function displayOrders() {

    let orderList = document.getElementById("incoming-orders");

    orderList.innerHTML = "";

    if (orders.length === 0) {

        orderList.innerHTML = "<p>No customer orders yet.</p>";

        return;
    }

    orders.forEach(function(order, index) {

        orderList.innerHTML += `
            <div class="menu-item">

                <h3>Customer Order #${index + 1}</h3>

                <p>Items: ${order.items.join(", ")}</p>

                <h4>Total: $${Number(order.total).toFixed(2)}</h4>

            </div>
        `;

    });

}
