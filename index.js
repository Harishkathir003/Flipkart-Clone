
const products = [

 

    {

        id: 1,

        name: "HP Laptop",

        price: 49999,

        category: "Electronics",

        image: "images/laptop.jpg",

        rating: "4.5",

        description: "Powerful laptop for study, office and entertainment."

    },

 

    {

        id: 2,

        name: "iPhone 16 pro",

        price: 169999,

        category: "Mobiles",

        image: "images/iphone.jpg",

        rating: "4.6",

        description: "Premium smartphone with powerful performance."

    },

 

    {

        id: 3,

        name: "Men T-Shirt",

        price: 799,

        category: "Fashion",

        image: "images/tshirt.jpg",

        rating: "4.2",

        description: "Comfortable cotton T-Shirt."

    },

 

    {

        id: 4,

        name: "Headphones",

        price: 1999,

        category: "Electronics",

        image: "images/headphones.jpg",

        rating: "4.4",

        description: "Wireless headphones with clear sound."

    },

 

    {

        id: 5,

        name: "Smart Watch",

        price: 2999,

        category: "Electronics",

        image: "images/watch.jpg",

        rating: "4.3",

        description: "Smart watch with fitness tracking."

    },

 

    {

        id: 6,

        name: "Shirt",

        price: 2499,

        category: "Fashion",

        image: "images/Shirt.jpg",

        rating: "4.1",

        description: "Comfortable shoes for everyday use."

    },

 

    {

        id: 7,

        name: "Backpack",

        price: 1299,

        category: "Accessories",

        image: "images/bag.jpg",

        rating: "4.5",

        description: "Stylish backpack with multiple compartments."

    },

 

    {

        id: 8,

        name: "Bluetooth Speaker",

        price: 1599,

        category: "Electronics",

        image: "images/speaker.jpg",

        rating: "4.4",

        description: "Portable Bluetooth speaker."

    },

    {

        id: 9,

        name: "iphone 17",

        price: 89999,

        category: "Mobiles",

        image: "images/iphone17.jpg",

        rating: "4.4",

        description: "Premium smartphone with powerful performance."

    },

    {

        id: 10,

        name: "vivo v30 pro",

        price: 44999,

        category: "Mobiles",

        image: "images/vivo.jpg",

        rating: "4.4",

        description: "Premium smartphone with powerful performance."

    },

    {

        id: 11,

        name: "oppo A3 pro",

        price: 24999,

        category: "Mobiles",

        image: "images/oppo.jpg",

        rating: "4.4",

        description: "Premium smartphone with powerful performance."

    },

        {

        id:12,

        name: "Kurti",

        price: 1099,

        category: "Fashion",

        image: "images/kurti.jfif",

        rating: "4.4",

        description: "Premium smartphone with powerful performance."

    },

        {

        id: 13,

        name: "Saree",

        price: 3099,

        category: "Fashion",

        image: "images/saree.webp",

        rating: "4.1",

        description: "Comfortable shoes for everyday use."

    },

    {

        id: 14,

        name: "Perfume",

        price: 699,

        category: "Accessories",

        image: "images/perfume.webp",

        rating: "4.5",

        description: "Stylish backpack with multiple compartments."

    },

        {

        id: 15,

        name: "Trimmer",

        price: 1299,

        category: "Accessories",

        image: "images/trimmer.jfif",

        rating: "4.5",

        description: "Stylish backpack with multiple compartments."

    },

        {

        id: 16,

        name: "Notebook",

        price: 249,

        category: "Accessories",

        image: "images/notebook.jfif",

        rating: "4.5",

        description: "Stylish backpack with multiple compartments."

    },

];

 

 

// GLOBAL VARIABLES

const app = document.querySelector("#app");

let cart = [];

let wishlist = [];

let currentUser = null;

let selectedProduct = null;

 

let users = JSON.parse(localStorage.getItem("users")) || [];

 

// HOME PAGE

 

function showHome() {

 

    app.innerHTML = `

        <header class="header">

            <div class="logo" id="logo"> Flipkart </div>

            <div class="search">

            <input type="text" id="searchInput" placeholder="Search for products...">

            </div>

            <div class="header-buttons">

                <button id="loginBtn">  👤 Login </button>

                <button id="homeSignupBtn"> Signup </button>

                <button id="cartBtn"> 🛒 Cart (${cart.length}) </button>

                <button id="wishlistBtn"> ❤️ Wishlist (${wishlist.length}) </button>

            </div>

 

        </header>

 

        <nav class="categories">

 

            <button data-category="All"> All  </button>

            <button data-category="Electronics"> Electronics </button>

            <button data-category="Mobiles"> Mobiles </button>

            <button data-category="Fashion"> Fashion </button>

            <button data-category="Accessories"> Accessories </button>

 

        </nav>

 

        <section class="banner">

 

             <h1>Big Billion Style Sale</h1>

             <p>  Best Products | Best Prices | Fast Delivery </p>

 

        </section>

 

        <section class="products">

 

            <h2> Top Products </h2>

            <div class="product-container" id="productContainer">  </div>

 

        </section> `;

 

 

    displayProducts(products);

 

    setupHomeEvents();

}

 

// DISPLAY PRODUCTS

 

 

function displayProducts(productList) {

 

    const container = document.querySelector("#productContainer");

     container.innerHTML = productList.map(function(product) {

        return `

            <div

                class="product-card"

                data-id="${product.id}">

                <img src="${product.image}" alt="${product.name}">

                <h3> ${product.name}</h3>

                <p class="rating"> ⭐ ${product.rating} </p>

                <p class="price"> ₹${product.price} </p>

 

                <div class="card-buttons">

 

                    <button class="cart-btn" data-id="${product.id}"> 🛒 Cart </button>

 

                    <button class="wishlist-btn" data-id="${product.id}"> ❤️ </button>

 

                </div>

 

            </div>

 

        `;

 

    }).join("");

 

    setupProductEvents();

}

 

// HOME EVENTS

 

function setupHomeEvents() {

 

    const logo =  document.querySelector("#logo");

 

    logo.addEventListener("click", function() {

 

        showHome();

 

    });

 

 

    const cartBtn = document.querySelector("#cartBtn");

 

    cartBtn.addEventListener("click", function() {

 

        showCart();

 

    });

 

 

    const wishlistBtn = document.querySelector("#wishlistBtn");

 

    wishlistBtn.addEventListener("click", function() {

 

        showWishlist();

 

    });

 

 

    const loginBtn = document.querySelector("#loginBtn");

 

    loginBtn.addEventListener("click", function() {

 

        showLogin();

 

    });

 

    const homeSignupBtn = document.querySelector("#homeSignupBtn");

 

        homeSignupBtn.addEventListener("click", function() {

            showSignup();

        });

 

    const categories = document.querySelectorAll(

            ".categories button"

        );

 

 

    categories.forEach(function(button) {

 

        button.addEventListener("click",

            function() {

 

                const category = button.dataset.category;

 

                if (category === "All") {

 

                    displayProducts(products);

 

                } 

                else {

 

                    const filtered = products.filter(function(product) {

 

                            return product.category === category;

 

                        });

 

                    displayProducts(filtered);

 

                }

 

            }

        );

 

    });

 

 

    const searchInput = document.querySelector("#searchInput");

 

    searchInput.addEventListener( "input",

        function() {

 

            const value = searchInput.value.toLowerCase();

 

            const result = products.filter(function(product) {

 

                    return product.name

                        .toLowerCase()

                        .includes(value);

 

                });

 

 

            displayProducts(result);

 

        }

    );

}

 

// PRODUCT EVENTS

 

 

function setupProductEvents() {

 

    const cards = document.querySelectorAll(".product-card");

 

    cards.forEach(function(card) {

 

        card.addEventListener( "click",

            function(event) {

 

                if (event.target.classList.contains("cart-btn"))

                 {

                    return;

                }

 

                if (event.target.classList.contains("wishlist-btn")) 

                {

                    return;

                }

 

                const id = Number(card.dataset.id);

 

                showProductDetails(id);

 

            }

        );

 

    });

 

 

    const cartButtons = document.querySelectorAll(".cart-btn");

 

 

    cartButtons.forEach(function(button) {

 

        button.addEventListener("click",

            function(event) {

 

                event.stopPropagation();

 

                const id =

                    Number(button.dataset.id);

 

                addToCart(id);

 

            }

        );

 

    });

 

 

    const wishlistButtons = document.querySelectorAll(

            ".wishlist-btn"

        );

 

    wishlistButtons.forEach(function(button) {

 

        button.addEventListener("click",

            function(event) {

 

                event.stopPropagation();

 

                const id = Number(button.dataset.id);

 

                addToWishlist(id);

            }

        );

 

    });

 

}

 

// PRODUCT DETAILS PAGE

 

function showProductDetails(id) {

 

    const product = products.find(function(item) {

 

            return item.id === id;

 

        });

 

 

    selectedProduct = product;

 

 

    app.innerHTML = `

 

        <header class="header">

 

        ${homeArrow()}

 

            <div class="header-buttons">

                <button id="detailsCart"> 🛒 Cart </button>

                <button id="detailsWishlist"> ❤️ Wishlist </button>

            </div>

 

        </header>

 

 

        <section class="details">

 

            <img src="${product.image}"  alt="${product.name}" >

 

            <div class="details-info">

                <h1> ${product.name} </h1>

                <p> ⭐ ${product.rating} </p>

                <p class="details-price"> ₹${product.price}</p>

                <p> ${product.description} </p>

                <button class="cart-btn" id="detailsAddCart"> 🛒 Add to Cart </button>

                <button class="wishlist-btn" id="detailsWishlistBtn"> ❤️ Wishlist </button>

            </div>

 

        </section>

 

    `;

 

    document

        .querySelector("#homeArrow")

        .addEventListener("click", showHome);

 

    document

        .querySelector("#detailsCart")

        .addEventListener( "click",showCart);

 

    document

        .querySelector("#detailsWishlist")

        .addEventListener("click",showWishlist);

 

    document

        .querySelector("#detailsAddCart")

        .addEventListener("click",

            function() {

                addToCart(id);

            }

        );

 

    document

        .querySelector("#detailsWishlistBtn")

        .addEventListener( "click",

            function() {

                 addToWishlist(id);

            }

        );

 

}

 

// ADD CART

 

function updateCartCount() {

    const cartBtn = document.querySelector("#cartBtn");

 

    if (cartBtn) {

        cartBtn.innerText = "🛒 Cart (" + cart.length + ")";

    }

}

function addToCart(id) {

 

    const product = products.find(function(item) {

            return item.id === id;

        });

 

 

    const alreadyExists = cart.some(function(item) {

            return item.id === id;

        });

 

 

if (!alreadyExists) {

    cart.push(product);

    updateCartCount();

    alert(product.name + " added to cart 🛒");

}

    else {

        alert("Already in cart");

    }

 

}

 

// CART PAGE

 

function showCart() {

 

    app.innerHTML = `

 

        <header class="header"> ${homeArrow()} </header>

 

        <section class="cart-page">

            <h1>🛒 My Cart</h1>

            <div id="cartItems"> </div>

            <h2 id="total"> </h2>

            <button class="checkout-btn" id="checkoutBtn"> Proceed to Checkout </button>

        </section>

 

    `;

    const cartItems = document.querySelector("#cartItems");

 

    if (cart.length === 0) {

 

        cartItems.innerHTML = `

            <h2>Your cart is empty</h2>

            <button class="submit-btn" id="continueShoppingBtn">Continue Shopping</button>

        `;

 

        document

            .querySelector("#continueShoppingBtn")

            .addEventListener("click", showHome);

 

    } else {

 

        cartItems.innerHTML =

            cart.map(function(product) {

 

                return `

                    <div class="cart-item">

                        <img src="${product.image}">

                        <div>

                            <h3> ${product.name} </h3>

                            <p> ₹${product.price} </p>

                        </div>

                        <button class="remove-btn" data-id="${product.id}"> Remove </button>

                    </div>

                `;

 

            }).join("");

 

    }

 

    let total = 0;

 

    cart.forEach(function(product) {

        total += product.price;

    });

 

    document.querySelector("#total")

        .innerText = "Total: ₹" + total;

 

    document

    .querySelector("#homeArrow")

    .addEventListener(

        "click",

        showHome

    );

 

    document

        .querySelector("#checkoutBtn")

        .addEventListener(

            "click",

            function() {

 

                if (cart.length === 0) {

                    alert("Cart is empty");

                    return;

                }

                showAddress();

            }

        );

 

    const removeButtons = document.querySelectorAll(

            ".remove-btn"

        );

 

    removeButtons.forEach(function(button) {

 

        button.addEventListener(

            "click",

            function() {

 

                const id = Number(button.dataset.id);

                cart = cart.filter(function(product) {

                        return product.id !== id;

                    });

                showCart();

            }

        );

 

    });

 

}

 

// WISHLIST PAGE

 

function updateWishlistCount() {

    const wishlistBtn = document.querySelector("#wishlistBtn");

 

    if (wishlistBtn) {

        wishlistBtn.innerText = "❤️ Wishlist (" + wishlist.length + ")";

    }

}

function addToWishlist(id) {

 

    const product = products.find(function(product) {

 

            return product.id === id;

 

        });

 

 

    const exists = wishlist.some(function(product) {

 

            return product.id === id;

 

        });

 

 

    if (!exists) {

 

        wishlist.push(product);

        updateWishlistCount();

 

        alert(

            product.name + " added to Wishlist ❤️"

        );

 

    } else {

 

        alert("Already in wishlist");

 

    }

 

}

 

 

function showWishlist() {

 

    app.innerHTML = `

    

        <header class="header">

 

            ${homeArrow()}

 

        </header>

 

 

        <section class="wishlist-page">

 

            <h1> ❤️ My Wishlist </h1>

 

            <div id="wishlistItems">

            </div>

 

        </section>

 

    `;

 

    const container =

        document.querySelector("#wishlistItems");

 

 

    if (wishlist.length === 0) {

 

        container.innerHTML = `

            <h2>Wishlist is empty</h2>

        `;

 

    } else {

 

        container.innerHTML =

            wishlist.map(function(product) {

 

                return `

 

                    <div class="wishlist-item">

 

                        <img src="${product.image}">

 

                        <div>

 

                            <h3> ${product.name} </h3>

 

                            <p>  ₹${product.price} </p>

 

                            <button class="remove-wishlist-btn" data-id="${product.id}"> Remove </button>

 

                        </div>

 

                    </div>

 

                `;

 

            }).join("");

 

    }

 

 

    // Back to Home

    document

        .querySelector("#homeArrow")

        .addEventListener(

            "click",

            showHome

        );

 

 

    // Remove Wishlist

    const removeButtons =

        document.querySelectorAll(

            ".remove-wishlist-btn"

        );

 

 

    removeButtons.forEach(function(button) {

 

        button.addEventListener(

            "click",

            function() {

 

                const id =

                    Number(button.dataset.id);

 

                wishlist =

                    wishlist.filter(

                        function(product) {

 

                            return product.id !== id;

 

                        }

                    );

 

                showWishlist();

 

            }

        );

 

    });

 

}

 

// LOGIN PAGE

 

function showLogin() {

 

    app.innerHTML = `

 

        <section class="login-page">

 

            ${homeArrow()}

 

            <h1>👤 Login</h1>

 

            <form class="form" id="loginForm">

 

                <input

                    type="email"

                    id="loginEmail"

                    placeholder="Email"

                    required

                >

 

                <input

                    type="password"

                    id="loginPassword"

                    placeholder="Password"

                    required

                >

 

                <button class="submit-btn" type="submit">

                    Login

                </button>

 

            </form>

 

            <p>Don't have an account?</p>

 

            <button id="signupBtn">Signup</button>

 

        </section>

 

    `;

 

    // LOGIN AUTHENTICATION

 

    document

        .querySelector("#loginForm")

        .addEventListener("submit", function(event) {

 

            event.preventDefault();

 

            const email = document

                .querySelector("#loginEmail")

                .value.trim()

                .toLowerCase();

 

            const password = document

                .querySelector("#loginPassword")

                .value;

 

            // Find registered user

 

            const user = users.find(function(item) {

 

                return item.email === email &&

                       item.password === password;

 

            });

 

            // Invalid login

 

            if (!user) {

 

                alert("Invalid Email or Password!");

 

                return;

 

            }

 

            // Successful login

 

            currentUser = {

 

                name: user.name,

                email: user.email

 

            };

 

            alert("Login successful!");

 

            showCart();

 

        });

 

 

    // SIGNUP BUTTON

 

    document

        .querySelector("#signupBtn")

        .addEventListener("click", showSignup);

 

 

    // HOME BUTTON

 

    document

        .querySelector("#homeArrow")

        .addEventListener("click", showHome);

 

}

 

 

// SIGNUP

 

function showSignup() {

 

   app.innerHTML = `

 

    <section class="login-page">

 

        ${homeArrow()}

 

        <h1> 👤 Create Account </h1>

 

            <form class="form" id="signupForm">

 

                <input type="text" id="signupName" placeholder="Full Name" required>

 

                <input type="email" id="signupEmail" placeholder="Email" required>

 

                <input type="password" id="signupPassword" placeholder="Password" required>

 

                <button class="submit-btn" type="submit"> Signup </button>

 

            </form>

 

        </section>

 

    `;

 

    document

        .querySelector("#homeArrow")

        .addEventListener("click", function () {

 

        showHome();

 

    });

    document

        .querySelector("#signupForm")

        .addEventListener("submit", function(event) {

            event.preventDefault();

 

            const name = document.querySelector("#signupName").value.trim();

            const email = document.querySelector("#signupEmail").value.trim().toLowerCase();

            const password = document.querySelector("#signupPassword").value;

 

            if (password.length < 8) {

                alert("Password must contain at least 8 characters.");

                return;

            }

 

            const existingUser = users.find(function(user) {

                return user.email === email;

            });

 

            if (existingUser) {

                alert("This email is already registered. Please login.");

                showLogin();

                return;

            }

 

            const newUser = {

                name: name,

                email: email,

                password: password

            };

 

            users.push(newUser);

            localStorage.setItem("users", JSON.stringify(users));

 

            alert("Signup successful! Please login.");

            showLogin();

        });

 

}

 

// ADDRESS PAGE

 

function showAddress() {

 

    app.innerHTML = `

 

        <section class="address-page">

 

            <h1>📍 Delivery Address </h1>

 

 

            <form class="form" id="addressForm">

 

                <input type="text" placeholder="Full Name" required>

 

                <input type="text" placeholder="Mobile Number" required>

 

                <textarea placeholder="Full Address" required> </textarea>

 

                <input type="text" placeholder="City" required>

 

                <input type="text" placeholder="Pincode" required>

 

                <button type="submit" class="submit-btn"> Continue </button>

 

            </form>

 

        </section>

 

    `;

 

 

    document

        .querySelector("#addressForm")

        .addEventListener(

            "submit",

            function(event) {

 

                event.preventDefault();

 

                showPayment();

 

            }

        );

 

}

 

// CHECKOUT / PAYMENT

 

function showPayment() {

 

    let total = 0;

 

 

    cart.forEach(function(product) {

 

        total += product.price;

 

    });

 

 

    app.innerHTML = `

 

        <section class="checkout-page">

 

            <h1> 💳 Checkout </h1>

 

            <h2>Order Total: ₹${total} </h2>

 

            <br>

 

            <h3> Select Payment Method </h3>

 

            <form class="form" id="paymentForm">

 

                <select id="payment" required>

 

                    <option value=""> Select Payment </option>

 

                    <option value="card"> 💳 Credit / Debit Card </option>

 

                    <option value="upi"> 📱 UPI </option>

 

                    <option value="cod"> 💵 Cash on Delivery </option>

 

                </select>

 

                <button type="submit" class="payment-btn"> Place Order</button>

 

            </form>

 

        </section>

 

    `;

 

    document

        .querySelector("#paymentForm")

 

        .addEventListener( "submit",

            function(event) {

 

                event.preventDefault();

 

                const paymentMethod = document.querySelector("#payment").value;

                showCheckout(paymentMethod);

 

            }

        );

 

}

 

// ORDER REVIEW PAGE

 

function showCheckout(paymentMethod) {

 

    if (cart.length === 0) {

        alert("Your cart is empty.");

        showHome();

        return;

    }

 

    if (!paymentMethod) {

        alert("Please select a payment method.");

        showPayment();

        return;

    }

 

    let total = 0;

 

    cart.forEach(function(product) {

        total += product.price;

    });

 

    app.innerHTML = `

        <section class="checkout-page">

 

            <h1>🛒 Order Summary</h1>

 

            <div>

                ${cart.map(function(product) {

                    return `

                        <p>${product.name} - ₹${product.price}</p>

                    `;

                }).join("")}

            </div>

 

            <h2>Total Amount: ₹${total}</h2>

 

            <p>Payment Method: ${paymentMethod.toUpperCase()}</p>

 

            <button class="submit-btn" id="placeOrderBtn">

                Confirm Order

            </button>

 

        </section>

    `;

 

    document

        .querySelector("#placeOrderBtn")

        .addEventListener("click", showSuccess);

}

 

// SUCCESS PAGE

 

function showSuccess() {

 

    app.innerHTML = `

 

        <section class="success-page">

 

            <h1> ✅ Order Placed Successfully! </h1>

 

            <p> Thank you for shopping with us. </p>

 

            <p> Your order will be delivered soon. </p>

 

 

            <button class="submit-btn" id="homeBtn"> 🏠 Back to Home </button>

 

        </section>

 

    `;

 

 

    document

        .querySelector("#homeBtn")

 

        .addEventListener("click",

            function() {

 

                cart = [];

 

                showHome();

 

            }

        );

 

}

 

// FIRST PAGE

 

showHome();

 

function homeArrow() {

 

    return `

        <button class="home-arrow" id="homeArrow">

            ← Home

        </button>

    `;

 

}

