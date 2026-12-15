const loginBtn = document.getElementById("login-btn");
const signupBtn = document.getElementById("signup-btn");
const forgotBtn = document.getElementById("forgot-btn");
const messageDisplay = document.getElementById("message");

if (signupBtn) {
    signupBtn.addEventListener("click", function() {
        const username = document.getElementById("user-signup").value.trim();
        const password = document.getElementById("pass-signup").value;
        const confirmPassword = document.getElementById("pass-confirm").value;

        if (!username || !password || !confirmPassword) {
            messageDisplay.textContent = "Please fill in all fields.";
            return;
        }
        if (password !== confirmPassword) {
            messageDisplay.textContent = "Passwords do not match.";
            return;
        }
        const userdata = {username: username, password: password};
        localStorage.setItem("userdata", JSON.stringify(userdata));
        messageDisplay.textContent = "Signup successful! You can now log in.";
    });
}
if (loginBtn) {
    loginBtn.addEventListener("click", function() {
        const username = document.getElementById("user-login").value.trim();
        const password = document.getElementById("pass-login").value;
        const storedData = localStorage.getItem("userdata");

        if (!username || !password) {
            messageDisplay.textContent = "Please fill in all fields.";
            return;
        }
        if (!storedData) {
            messageDisplay.textContent = "Please sign up first.";
            return;
        }
        const userData = JSON.parse(storedData);

        if (userData.username === username && userData.password === password) {
            window.location.href = "home.html";
        } else {
            messageDisplay.textContent = "Wrong username or password.";
        }
    });
}
if (forgotBtn) {
    forgotBtn.addEventListener("click", function() {
        const username = document.getElementById("user-forgot").value.trim();
        const newPassword = document.getElementById("pass-forgot").value;
        const confirmPassword = document.getElementById("pass-confirm-forgot").value;
        const storedData = localStorage.getItem("userdata");

        if (!username || !newPassword || !confirmPassword) {
            messageDisplay.textContent = "Please fill in all fields.";
            return;
        }
        if (newPassword !== confirmPassword) {
            messageDisplay.textContent = "Passwords do not match.";
            return;
        }
        if (!storedData) {
            messageDisplay.textContent = "No account was found. Please register first.";
            return;
        }
        const userData = JSON.parse(storedData);
        if (userData.username !== username) {
            messageDisplay.textContent = "That username was not found.";
            return;
        }

        userData.password = newPassword;
        localStorage.setItem("userdata", JSON.stringify(userData));
        messageDisplay.textContent = "Password updated! You can now log in.";
    });
}

// MANAGER PORTAL
const managerUsername = "manager";
const managerPassword = "azteca123";

const MENU_CATEGORIES = [
    "Tacos",
    "Quesadillas",
    "Burritos",
    "Appetizers",
    "Rice Bowls",
    "Fajitas",
    "Combo Meals",
    "Enchiladas",
    "Desserts"
];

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

let menuItems = JSON.parse(localStorage.getItem("azteca_menu"));
if (!menuItems || menuItems.length === 0) {
    menuItems = DEFAULT_MENU;
    localStorage.setItem("azteca_menu", JSON.stringify(menuItems));
}

let mealDeal = JSON.parse(localStorage.getItem("azteca_meal_deal")) || DEFAULT_MEAL_DEAL;
let orders = JSON.parse(localStorage.getItem("orders")) || [];

function managerLogin() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username === managerUsername && password === managerPassword) {
        document.getElementById("login-section").style.display = "none";
        document.getElementById("dashboard").style.display = "block";
        loadMealDealEditor();
        displayMenu();
        displayOrders();
    } else {
        document.getElementById("login-message").innerText = "Incorrect username or password!";
    }
}

function managerLogout() {
    document.getElementById("dashboard").style.display = "none";
    document.getElementById("login-section").style.display = "block";
    document.getElementById("username").value = "";
    document.getElementById("password").value = "";
}

function loadMealDealEditor() {
    mealDeal = JSON.parse(localStorage.getItem("azteca_meal_deal")) || DEFAULT_MEAL_DEAL;
    document.getElementById("deal-edit-title").value = mealDeal.title;
    document.getElementById("deal-edit-description").value = mealDeal.description;
    document.getElementById("deal-edit-price").value = mealDeal.price;
    document.getElementById("deal-edit-active").checked = mealDeal.active !== false;
}

function saveMealDeal() {
    const title = document.getElementById("deal-edit-title").value.trim();
    const description = document.getElementById("deal-edit-description").value.trim();
    const price = Number(document.getElementById("deal-edit-price").value);
    const active = document.getElementById("deal-edit-active").checked;

    if (!title || !description || !Number.isFinite(price) || price <= 0) {
        alert("Please enter a valid Meal Deal title, description, and price.");
        return;
    }

    mealDeal = { title, description, price, active };
    localStorage.setItem("azteca_meal_deal", JSON.stringify(mealDeal));
    alert("Meal Deal updated! It is now live on the restaurant menu.");
}

function saveMenu() {
    localStorage.setItem("azteca_menu", JSON.stringify(menuItems));
}

function addItem() {
    const category = document.getElementById("item-category").value;
    const name = document.getElementById("item-name").value.trim();
    const description = document.getElementById("item-description").value.trim();
    const priceText = document.getElementById("item-price").value;
    const price = Number(priceText);
    const image = document.getElementById("item-image").value.trim() || "download.webp";

    if (!name || !description || priceText === "" || !Number.isFinite(price) || price <= 0) {
        alert("Please enter a valid name, description, and price.");
        return;
    }

    menuItems.push({
        category: category,
        name: name,
        description: description,
        price: price,
        image: image
    });

    saveMenu();
    displayMenu();

    document.getElementById("item-name").value = "";
    document.getElementById("item-description").value = "";
    document.getElementById("item-price").value = "";
    document.getElementById("item-image").value = "";
}

function displayMenu() {
    const menuList = document.getElementById("menu-list");
    if (!menuList) return;

    menuItems = JSON.parse(localStorage.getItem("azteca_menu")) || [];
    menuList.innerHTML = "";

    menuItems.forEach(function(item, index) {
        const categoryOptions = MENU_CATEGORIES.map(cat =>
            `<option value="${cat}" ${item.category === cat ? "selected" : ""}>${cat}</option>`
        ).join("");

        menuList.innerHTML += `
            <div class="menu-item" id="menu-card-${index}">
                <div id="view-mode-${index}">
                    <span class="category-tag">${item.category}</span>
                    <h3>${item.name}</h3>
                    <p>${item.description || ""}</p>
                    <h4>$${Number(item.price).toFixed(2)}</h4>
                    <button onclick="toggleEditMode(${index}, true)">Edit Item</button>
                    <button class="delete-btn" onclick="deleteItem(${index})">Remove Item</button>
                </div>

                <div id="edit-mode-${index}" style="display: none;">
                    <label>Category</label>
                    <select id="edit-cat-${index}">${categoryOptions}</select>

                    <label>Name</label>
                    <input type="text" id="edit-name-${index}" value="${item.name.replace(/"/g, '&quot;')}">

                    <label>Description</label>
                    <input type="text" id="edit-desc-${index}" value="${(item.description || "").replace(/"/g, '&quot;')}">

                    <label>Price ($)</label>
                    <input type="number" step="0.01" id="edit-price-${index}" value="${item.price}">

                    <label>Image Path/URL</label>
                    <input type="text" id="edit-img-${index}" value="${(item.image || "").replace(/"/g, '&quot;')}">

                    <button onclick="saveEditedItem(${index})">Save Changes</button>
                    <button type="button" onclick="toggleEditMode(${index}, false)">Cancel</button>
                </div>
            </div>
        `;
    });
}

function toggleEditMode(index, isEditing) {
    document.getElementById(`view-mode-${index}`).style.display = isEditing ? "none" : "block";
    document.getElementById(`edit-mode-${index}`).style.display = isEditing ? "block" : "none";
}

function saveEditedItem(index) {
    const category = document.getElementById(`edit-cat-${index}`).value;
    const name = document.getElementById(`edit-name-${index}`).value.trim();
    const description = document.getElementById(`edit-desc-${index}`).value.trim();
    const price = Number(document.getElementById(`edit-price-${index}`).value);
    const image = document.getElementById(`edit-img-${index}`).value.trim() || "download.webp";

    if (!name || !description || !Number.isFinite(price) || price <= 0) {
        alert("Please enter a valid name, description, and price.");
        return;
    }

    menuItems[index] = {
        category: category,
        name: name,
        description: description,
        price: price,
        image: image
    };

    saveMenu();
    displayMenu();
}

function deleteItem(index) {
    if (confirm("Are you sure you want to remove this item from the menu?")) {
        menuItems.splice(index, 1);
        saveMenu();
        displayMenu();
    }
}

function displayOrders() {
    const orderList = document.getElementById("incoming-orders");
    if (!orderList) return;

    orders = JSON.parse(localStorage.getItem("orders")) || [];
    orderList.innerHTML = "";

    if (orders.length === 0) {
        orderList.innerHTML = "<p>No customer orders yet.</p>";
        return;
    }

    orders.forEach(function(order, index) {
        orderList.innerHTML += `
            <div class="menu-item">
                <h3>Customer Order #${index + 1}</h3>
                <p><strong>Order ID:</strong> ${order.orderID || "N/A"}</p>
                <p><strong>Customer:</strong> ${order.customer || "N/A"}</p>
                <p><strong>Order Type:</strong> ${order.orderType || "Pickup"}</p>
                <p><strong>Payment:</strong> ${order.payment || "N/A"}</p>
                <p><strong>Items:</strong> ${(order.items || []).join(", ")}</p>
                <h4>Total: $${Number(order.total).toFixed(2)}</h4>
            </div>
        `;
    });
}