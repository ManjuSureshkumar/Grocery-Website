/* ================= ELEMENTS ================= */

const signupPopup =
document.getElementById("signupPopup");

const loginPopup =
document.getElementById("loginPopup");

/* ================= KEEP USER LOGGED IN ================= */

window.addEventListener("DOMContentLoaded", () => {

    const isLoggedIn =
    localStorage.getItem("isLoggedIn");

    if(isLoggedIn === "true"){

        showUserIcons();

        updateCartCount();
    }

});

/* ================= SHOW USER ICONS ================= */

function showUserIcons(){

    const userSection =
    document.getElementById("userSection");

    userSection.innerHTML = `

    <div class="user-icons">

        <!-- PROFILE -->
        <div class="profile-wrapper">

            <div class="profile-box" id="profileBtn">

            <img src="images/profile.jpg" alt="">

            </div>

            <!-- DROPDOWN -->
            <div class="profile-dropdown" id="profileDropdown">

                <h2>My Accounts</h2>

                <a href="profile.html">
                    Personal Information
                </a>

                <a href="cart.html">
                    My order
                </a>

                <a href="tracking.html">
                    Tracking order
                </a>

                <a href="profile.html">
                    Password Manager
                </a>

                <a href="profile.html">
                    Logout
                </a>

            </div>

        </div>

        <!-- WISHLIST -->
        <a href="wishlist.html">

            <i class="fa-regular fa-heart"></i>
    
        </a>

        <!-- CART -->

        
        <a href="cart.html" class="cart-wrapper">

            <i class="fa-solid fa-cart-shopping cart-icon"></i>

            <span class="cart-count" id="cartCount">0</span>

        </a>

        <!-- BELL -->

        <div class="bell-icon">

            <i class="fa-regular fa-bell"></i>

            <span class="notification-dot"></span>

        </div>

    </div>

    `;
 

/* ================= DROPDOWN FUNCTION ================= */

    const profileBtn =
    document.getElementById("profileBtn");

    const profileDropdown =
    document.getElementById("profileDropdown");

    profileBtn.addEventListener("click", () => {

        if(profileDropdown.style.display === "flex"){

            profileDropdown.style.display = "none";

        }
        else{

            profileDropdown.style.display = "flex";

        }

    });

    /* CLOSE WHEN CLICK OUTSIDE */

    window.addEventListener("click", (e) => {

        if(
            !profileBtn.contains(e.target) &&
            !profileDropdown.contains(e.target)
        ){

            profileDropdown.style.display = "none";

        }

    });

}

/* ================= UPDATE CART COUNT ================= */ 

function updateCartCount(){
    const cart = JSON.parse(localStorage.getItem("cart")) || []; 
    
    const cartBadge = document.getElementById("cartCount");
    
    if(cartBadge){ cartBadge.innerText = cart.length; 

        } 
    }

/* ================= OPEN SIGNUP ================= */

document.addEventListener("click", function(e){

    if(e.target.id === "openSignup"){

        e.preventDefault();

        signupPopup.classList.add("active");

    }

});
/* ================= CLOSE SIGNUP ================= */

document.getElementById("closeSignup")
.addEventListener("click", function(){

    signupPopup.classList.remove("active");

});

/* ================= OPEN LOGIN ================= */

document.getElementById("openLogin")
.addEventListener("click", function(e){

    e.preventDefault();

    signupPopup.classList.remove("active");

    loginPopup.classList.add("active");

});

/* ================= CLOSE LOGIN ================= */

document.getElementById("closeLogin")
.addEventListener("click", function(){

    loginPopup.classList.remove("active");

});

/* ================= BACK TO SIGNUP ================= */

document.getElementById("backSignup")
.addEventListener("click", function(e){

    e.preventDefault();

    loginPopup.classList.remove("active");

    signupPopup.classList.add("active");

});

/* ================= SIGNUP ================= */

document.getElementById("signupBtn")
.addEventListener("click", function(){

    const name =
    document.getElementById("signupName").value;

    const email =
    document.getElementById("signupEmail").value;

    const password =
    document.getElementById("signupPassword").value;

    if(name === "" ||
       email === "" ||
       password === ""){

        alert("Please fill all fields");

        return;

    }

    /* SAVE USER */

    localStorage.setItem("userName", name);

    localStorage.setItem("userEmail", email);

    localStorage.setItem("userPassword", password);

    alert("Signup Successful");

    signupPopup.classList.remove("active");

    loginPopup.classList.add("active");

});

/* ================= LOGIN ================= */

document.getElementById("loginBtn")
.addEventListener("click", function(){

    const email =
    document.getElementById("loginEmail").value;

    const password =
    document.getElementById("loginPassword").value;

    const savedEmail =
    localStorage.getItem("userEmail");

    const savedPassword =
    localStorage.getItem("userPassword");

    if(email === savedEmail &&
       password === savedPassword){

        alert("Login Successful");

        loginPopup.classList.remove("active");

        /* SAVE LOGIN STATUS */

        localStorage.setItem("isLoggedIn", "true");

        /* CHANGE NAVBAR */

        showUserIcons();

    }else{

        alert("Invalid Email or Password");

    }

});

/* ================= CLOSE OUTSIDE ================= */

window.addEventListener("click", function(e){

    if(e.target === signupPopup){

        signupPopup.classList.remove("active");

    }

    if(e.target === loginPopup){

        loginPopup.classList.remove("active");

    }

});


/* ================= DEALS SLIDER ================= */

const dealsWrapper =
document.querySelector(".deals-wrapper");

if(dealsWrapper){

let dealsIsDown = false;
let dealsStartX;
let dealsScrollLeft;

dealsWrapper.addEventListener("mousedown", (e) => {

    dealsIsDown = true;

    dealsStartX =
    e.pageX - dealsWrapper.offsetLeft;

    dealsScrollLeft =
    dealsWrapper.scrollLeft;
});

dealsWrapper.addEventListener("mouseleave", () => {

    dealsIsDown = false;
});

dealsWrapper.addEventListener("mouseup", () => {

    dealsIsDown = false;
});

dealsWrapper.addEventListener("mousemove", (e) => {

    if(!dealsIsDown) return;

    e.preventDefault();

    const x =
    e.pageX - dealsWrapper.offsetLeft;

    const walk =
    (x - dealsStartX) * 2;

    dealsWrapper.scrollLeft =
    dealsScrollLeft - walk;
});

}
/* ================= FEATURED PRODUCTS SLIDER ================= */

const featuredWrapper =
document.querySelector(".featured-wrapper");

if(featuredWrapper){

let featuredIsDown = false;
let featuredStartX;
let featuredScrollLeft;

featuredWrapper.addEventListener("mousedown", (e) => {

    featuredIsDown = true;

    featuredStartX =
    e.pageX - featuredWrapper.offsetLeft;

    featuredScrollLeft =
    featuredWrapper.scrollLeft;
});

featuredWrapper.addEventListener("mouseleave", () => {

    featuredIsDown = false;
});

featuredWrapper.addEventListener("mouseup", () => {

    featuredIsDown = false;
});

featuredWrapper.addEventListener("mousemove", (e) => {

    if(!featuredIsDown) return;

    e.preventDefault();

    const x =
    e.pageX - featuredWrapper.offsetLeft;

    const walk =
    (x - featuredStartX) * 2;

    featuredWrapper.scrollLeft =
    featuredScrollLeft - walk;
});

}
/* ================= FAQ TOGGLE ================= */

const faqCards =
document.querySelectorAll(".faq-card");
if (faqCards){

faqCards.forEach((card) => {

    card.addEventListener("click", () => {

        card.classList.toggle("active");

    });

});

}
 
/* ================= CART FUNCTION ================= */

function initializeCart(){

    const addButtons =
    document.querySelectorAll(".add-btn");

    addButtons.forEach((button)=>{

        button.addEventListener("click", function(){

            /*const cartBadge =
            document.getElementById("cartCount");

            if(!cartBadge){

                alert("Please login first");
                return;
            }*/

            const productCard =
            button.closest(".product-card");

            const productName =
            productCard.querySelector(".product-name").innerText;

            const productPrice =
            productCard.querySelector(".product-price").innerText;

            const productImage =
            productCard.querySelector(".product-image img").src;

            let cart =
            JSON.parse(localStorage.getItem("cart")) || [];

            const existingProduct =
            cart.find(item => item.name === productName);

            if(existingProduct){

                existingProduct.quantity += 1;

            }else{

                cart.push({
                    name: productName,
                    price: productPrice,
                    image: productImage,
                    quantity: 1
                });

            }

            localStorage.setItem("cart", JSON.stringify(cart));

            updateCartCount();

            button.innerHTML =
            `Added <i class="fa-solid fa-check"></i>`;

            button.style.color = "black";

            const cartBadge =
            document.getElementById("cartCount");

            if(cartBadge){

                cartBadge.classList.add("active-cart");

                setTimeout(()=>{

                    cartBadge.classList.remove("active-cart");

                },300);

            }

        })

    });

}

/* ================= UPDATE CART COUNT ================= */

function updateCartCount(){

    const cart =
    JSON.parse(localStorage.getItem("cart")) || [];

    const cartBadge =
    document.getElementById("cartCount");

    if(cartBadge){

        let totalQty = 0;

        cart.forEach((item)=>{

            totalQty += item.quantity;

        });

        cartBadge.innerText = totalQty;

    }

}

/* ================= START ================= */

window.addEventListener("DOMContentLoaded", function(){

    initializeCart();

    updateCartCount();

    initializeWishlist();

});

/* ================= WISHLIST FUNCTION ================= */

function initializeWishlist(){

    const wishlistButtons =
    document.querySelectorAll(".wishlist");

    wishlistButtons.forEach((button)=>{

        button.addEventListener("click", function(){

            const productCard =
            button.closest(".product-card");

            const productName =
            productCard.querySelector(".product-name").innerText;

            const productPrice =
            productCard.querySelector(".product-price").innerText;

            const productImage =
            productCard.querySelector(".product-image img").src;

            let wishlist =
            JSON.parse(localStorage.getItem("wishlist")) || [];

            const existingProduct =
            wishlist.find(item => item.name === productName);

            if(existingProduct){

                alert("Already added in wishlist");

                return;
            }

            const today = new Date();

            const date =
            today.getDate() + " " +
            today.toLocaleString('default',{month:'long'}) +
            " " +
            today.getFullYear();

            wishlist.push({

                name: productName,
                price: productPrice,
                image: productImage,
                date: date,
                stock: "In Stock"

            });

            localStorage.setItem(
                "wishlist",
                JSON.stringify(wishlist)
            );

            /* HEART ACTIVE */

            const icon =
            button.querySelector("i");

            icon.classList.remove("fa-regular");

            icon.classList.add("fa-solid");

            icon.style.color = "red";

            alert("Added to wishlist");

        });

    });

}

/* ================= SHOW REGISTER BUTTON ================= */

window.addEventListener("DOMContentLoaded", () => {

    const isLoggedIn =
    localStorage.getItem("isLoggedIn");

    const userSection =
    document.getElementById("userSection");

    if(isLoggedIn !== "true"){

        userSection.innerHTML = `

        <a href="#"
        class="register-btn"
        id="openSignup">

            Register

        </a>

        `;

    }

});
 
 
  
