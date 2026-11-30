// DATA: 6 products in our online shop each with a name and price (in RUB)

var products = [
    { id: 1, name: "Wireless Mouse", price: 25 },
    { id: 2, name: "Mechanical Keyboard", price: 80 },
    { id: 3, name: "USB-C Hub", price: 35 },
    { id: 4, name: "Laptop Stand", price: 30 },
    { id: 5, name: "Webcam HD", price: 50 },
    { id: 6, name: "Headphones", price: 95 }
];

// Object holding selected items in the cart
// Each item inside cart will look like: { id: 1, name: "Wireless Mouse", price: 25, quantity: 2 }
var selectedData = {
    cart: []
};


// setup function which runs automatically when the HTML page finishes loading 

function setup() {
    var mainContainer = document.getElementById("mainContainer");
    renderProducts(products, mainContainer);
    updateCartUI();
}

// this tells the browser to wait until all HTML tags in index.html have finished loading, then run the setup() function.
document.addEventListener("DOMContentLoaded", setup);

// this function render the products on the left side
function renderProducts(productList, container) {
    // clear existing HTML inside mainContainer
    container.innerHTML = "";

    // loop over all 6 products and create a card for each
    for (const product of productList) {
        const card = makeProductElement(product);
        container.appendChild(card);
    }
}

function makeProductElement(product) {
    // Create outer <div> for the product card
    const cardElement = document.createElement("div");
    cardElement.classList.add("productCard");

    // Product Name
    const titleElement = document.createElement("div");
    titleElement.classList.add("productTitle");
    titleElement.innerHTML = product.name;

    // Product Price
    const priceElement = document.createElement("div");
    priceElement.classList.add("productPrice");
    priceElement.innerHTML = `₽${product.price}`;

    // "Add to Cart" Button
    const addButton = document.createElement("button");
    addButton.classList.add("addButton");
    addButton.innerHTML = "Add to Cart";

    // When user clicks "Add to Cart", add this product and redraw the cart
    addButton.onclick = () => {
        addProductToCart(product);
    };

    // Put title, price, and button inside the card
    cardElement.appendChild(titleElement);
    cardElement.appendChild(priceElement);
    cardElement.appendChild(addButton);

    return cardElement;
}

// Cart logic: Add, Increase (+), and Decrease (-) Quantity 

// Adds a product to the cart (or increases quantity by 1 if already in cart)
function addProductToCart(product) {
    // Check if the product is already inside selectedData.cart
    for (const item of selectedData.cart) {
        if (item.id === product.id) {
            item.quantity += 1;
            updateCartUI();
            return; // Stop here since we already updated the existing item
        }
    }

    // If not found in cart yet, push a new entry with quantity = 1
    selectedData.cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: 1
    });

    updateCartUI();
}

// Increases quantity by 1 when user clicks "+"
function increaseQuantity(productId) {
    for (const item of selectedData.cart) {
        if (item.id === productId) {
            item.quantity += 1;
        }
    }
    updateCartUI();
}

// Decreases quantity by 1 when user clicks "-" (removes item if quantity reaches 0)
function decreaseQuantity(productId) {
    const newCart = [];

    for (const item of selectedData.cart) {
        if (item.id === productId) {
            item.quantity -= 1;
        }
        // Only keep items whose quantity is still greater than 0
        if (item.quantity > 0) {
            newCart.push(item);
        }
    }

    selectedData.cart = newCart;
    updateCartUI();
}


// update cart UI: redraws the cart on the right side of the page based on selectedData.cart
function updateCartUI() {
    const selectedProductsElement = document.getElementById("selectedProductsElement");
    const totalElement = document.getElementById("totalElement");

    // clear old cart HTML
    selectedProductsElement.innerHTML = "";

    // show message if nothing is selected yet
    if (selectedData.cart.length === 0) {
        selectedProductsElement.innerHTML = "Cart is empty";
        totalElement.innerHTML = "₽0";
        return;
    }

    let totalPrice = 0;

    // Loop over each selected product in the cart
    for (const item of selectedData.cart) {
        // Calculate subtotal for this product
        const itemSubtotal = item.price * item.quantity;
        totalPrice += itemSubtotal;

        // Create a row <div> for this cart item
        const row = document.createElement("div");
        row.classList.add("cartItemRow");

        // Left text: "Wireless Mouse (₽25 x 2 = ₽50)"
        const infoSpan = document.createElement("span");
        infoSpan.innerHTML = `${item.name} (₽${item.price}) = ₽${itemSubtotal}`;

        // Right controls: "-" button, quantity number, "+" button
        const controlsDiv = document.createElement("div");

        const minusBtn = document.createElement("button");
        minusBtn.classList.add("qtyButton");
        minusBtn.innerHTML = "-";
        minusBtn.onclick = () => {
            decreaseQuantity(item.id);
        };

        const qtySpan = document.createElement("span");
        qtySpan.innerHTML = item.quantity;

        const plusBtn = document.createElement("button");
        plusBtn.classList.add("qtyButton");
        plusBtn.innerHTML = "+";
        plusBtn.onclick = () => {
            increaseQuantity(item.id);
        };

        controlsDiv.appendChild(minusBtn);
        controlsDiv.appendChild(qtySpan);
        controlsDiv.appendChild(plusBtn);

        row.appendChild(infoSpan);
        row.appendChild(controlsDiv);

        selectedProductsElement.appendChild(row);
    }

    // Update the total sum at the bottom
    totalElement.innerHTML = `₽${totalPrice}`;
}