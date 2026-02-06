/* ========= GLOBAL DATA ========= */
let cart = [];

let cartCountSpan = document.getElementById("cart-count");

/* ========= + / − BUTTONS ========= */
let increaseButtons = document.querySelectorAll(".increase");
let decreaseButtons = document.querySelectorAll(".decrease");

/* ========= INCREASE (+) ========= */
for (let i = 0; i < increaseButtons.length; i++) {
    increaseButtons[i].onclick = function () {

        let productCard = increaseButtons[i].parentElement.parentElement;

        let productName = productCard.querySelector("h3").innerText;

        let productPrice = Number(
            productCard.querySelector("p").innerText.replace("₹", "")
        );

        let qtySpan = productCard.querySelector(".qty");

        let found = false;

        for (let j = 0; j < cart.length; j++) {
            if (cart[j].name === productName) {
                cart[j].quantity++;
                qtySpan.innerText = cart[j].quantity;
                found = true;
                break;
            }
        }

        if (found === false) {
            cart.push({
                name: productName,
                price: productPrice,
                quantity: 1
            });
            qtySpan.innerText = 1;
        }

        updateCartCount();
        updateTotalPrice();
        showCart();
    };
}

/* ========= DECREASE (−) ========= */
for (let i = 0; i < decreaseButtons.length; i++) {
    decreaseButtons[i].onclick = function () {

        let productCard = decreaseButtons[i].parentElement.parentElement;

        let productName = productCard.querySelector("h3").innerText;
        let qtySpan = productCard.querySelector(".qty");

        for (let j = 0; j < cart.length; j++) {
            if (cart[j].name === productName) {

                if (cart[j].quantity > 0) {
                    cart[j].quantity--;
                    qtySpan.innerText = cart[j].quantity;
                }

                if (cart[j].quantity === 0) {
                    cart.splice(j, 1);
                    qtySpan.innerText = 0;
                }

                break;
            }
        }

        updateCartCount();
        updateTotalPrice();
        showCart();
    };
}

/* ========= CART COUNT ========= */
function updateCartCount() {
    let total = 0;

    for (let i = 0; i < cart.length; i++) {
        total += cart[i].quantity;
    }

    cartCountSpan.innerText = total;
}

/* ========= TOTAL PRICE ========= */
function updateTotalPrice() {
    let total = 0;

    for (let i = 0; i < cart.length; i++) {
        total += cart[i].price * cart[i].quantity;
    }

    document.getElementById("total-price").innerText = total;
}

/* ========= SHOW CART ========= */
function showCart() {
    let cartDiv = document.getElementById("cart");
    cartDiv.innerHTML = "";

    if (cart.length === 0) {
        cartDiv.innerHTML = "<p>Your cart is empty</p>";
        return;
    }

    for (let i = 0; i < cart.length; i++) {
        let item = cart[i];

        let itemDiv = document.createElement("div");
        itemDiv.innerHTML = `
            <p>
                ${item.name} x ${item.quantity}
                = ₹${item.price * item.quantity}
                <button class= "remove-btn">(❌</button>
            </p>
        `;
        itemDiv.querySelector(".remove-btn").onclick = function (){
            removeFromCart(item.name);
        };

        cartDiv.appendChild(itemDiv);
    }
}
function removeFromCart(productName){
    for(let i=0;i < cart.length;i++){
        if(cart[i].name === productName){
            cart.splice(i,1);
            break;
        }

    }
    let products = document.querySelectorAll(".product-card");
    for(let i=0;i < products.length;i++){
        let name = products[i].querySelector("h3").innerText;
        if(name === productName){
            products[i].querySelector(".qty").innerText = 0;

        }
    }
    updateCartCount();
    updateTotalPrice();
    showCart();

}

let placeOrderBtn = document.getElementById('placeOrderBtn');
let orderMessage = document.getElementById('orderMessage');

placeOrderBtn.addEventListener("click", function(){
    if(cart.length === 0){
        orderMessage.innerText = "Your cart is empty";
    }else{
        orderMessage.innerText = "Please fill the checkout form to confirm your order";
        document.getElementById('checkout').scrollIntoView({behavior:"smooth"})
    }
});

// let checkoutForm = document.getElementById("checkoutForm");
// let checkoutMessage = document.getElementById("checkoutMessage");

// checkoutForm.addEventListener("submit", function(e){
//     e.preventDefault();
//     if(cart.length === 0){
//         checkoutMessage.innerText = "Your cart is empty and product first";
//         return;
//     }
//     let name = document.getElementById("name").value.trim();
//     let phone = document.getElementById("phone").value.trim();
//     let address = document.getElementById("address").value.trim();
//     if(name === "" || phone === "" || address ==="") {
//         checkoutMessage.innerText = "Please fill in all details first";
//         return;
//     }
//     checkoutMessage.innerText = `Thank You ${name} ! Your order has been placed  ✅`;
//     cart = [];
//     updateCartCount();
//     updateTotalPrice();
//     showCart();
//     checkoutForm.reset();
// });

//Here this is the right code for whatsapp
// checkoutForm.addEventListener("submit", function(e){
//     e.preventDefault();

//     let name = document.getElementById("name").value;
//     let phone = document.getElementById("phone").value;
//     let address = document.getElementById("address").value;

//     if(cart.length === 0){
//         checkoutMessage.innerText = "Your cart is empty ❌";
//         return;
//     }

//     // Build the WhatsApp message
//     let message = "New Order from your website:%0A"; // %0A = newline in URL
//     cart.forEach(item => {
//         message += `${item.name} x ${item.quantity} = ₹${item.price * item.quantity}%0A`;
//     });
//     let total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
//     message += `Total: ₹${total}%0A`;
//     message += `Name: ${name}%0APhone: ${phone}%0AAddress: ${address}`;

//     // Your WhatsApp number with country code (e.g., India = 91)
//     let whatsappNumber = "91"; // <-- replace with your number
//     let whatsappURL = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${message}`;

//     // Open WhatsApp
//     window.open(whatsappURL, "_blank");

//     // Show confirmation message on page
//     checkoutMessage.innerText = "Your order is ready to send via WhatsApp ✅";

//     // Clear cart and reset UI
//     cart = [];
//     updateCartCount();
//     updateTotalPrice();
//     showCart();
// });

// https://docs.google.com/spreadsheets/d/1n88IPnO_LOnJpPqLuCYh3hF2-vpoAsSDB96Whl2tLaE/edit?gid=0#gid=0
// 1n88IPnO_LOnJpPqLuCYh3hF2-vpoAsSDB96Whl2tLaE
// // https://script.google.com/macros/s/AKfycby6uHLy17CZxeY0RGsH46zccpEeIv9l9i5Nqbg5m-_8s-tBzUUqE1ToifC0q7ULz28T/exec
// AKfycby6uHLy17CZxeY0RGsH46zccpEeIv9l9i5Nqbg5m-_8s-tBzUUqE1ToifC0q7ULz28T

let checkoutForm = document.getElementById("checkoutForm");
let checkoutMessage = document.getElementById("checkoutMessage");

checkoutForm.addEventListener("submit", function(e){
    e.preventDefault(); // prevent page reload

    // 1️⃣ Get user input
    let name = document.getElementById("name").value;
    let phone = document.getElementById("phone").value;
    let address = document.getElementById("address").value;

    // 2️⃣ Check if cart is empty
    if(cart.length === 0){
        checkoutMessage.innerText = "Your cart is empty ❌";
        return;
    }

    // 3️⃣ Prepare WhatsApp message
    let message = "🛒 New Order from your website:%0A";
    cart.forEach(item => {
        message += `${item.name} x ${item.quantity} = ₹${item.price * item.quantity}%0A`;
    });
    let total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    message += `Total: ₹${total}%0A`;
    message += `Name: ${name}%0APhone: ${phone}%0AAddress: ${address}`;

    // 4️⃣ Open WhatsApp
    let whatsappNumber = "91"; // <-- replace with your number including country code
    let whatsappURL = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${message}`;
    window.open(whatsappURL, "_blank");

    // 5️⃣ Send order to Google Sheet
    let sheetURL = "I need to write it here"; // <-- replace with your Web App URL
    fetch(sheetURL, {
        method: "POST",
        body: JSON.stringify({
            cart: cart,
            name: name,
            phone: phone,
            address: address
        })
    })
    .then(res => console.log("Order sent to Google Sheet"))
    .catch(err => console.error("Error sending to sheet", err));

    // 6️⃣ Show confirmation message on site
    checkoutMessage.innerText = "Your order is ready to send via WhatsApp ✅";

    // 7️⃣ Clear cart and update UI
    cart = [];
    updateCartCount();
    updateTotalPrice();
    showCart();
});
