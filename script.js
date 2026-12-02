
// Хадгалсан мэдээлэл

let requests = JSON.parse(localStorage.getItem("requests")) || [];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

let selectedCategory = "all";

let toastTimer;


// Жижиг мэдэгдэл

function showToast(message) {

    let toast = document.getElementById("toast");

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(function() {

        toast.classList.remove("show");

    }, 3000);

}


// Бүтээгдэхүүний ангилал

function filterProducts(category, button) {

    selectedCategory = category;

    let buttons = document.querySelectorAll(".categories button");

    buttons.forEach(function(item) {

        item.classList.remove("active");

    });

    button.classList.add("active");

    searchProducts();

}


// Бүтээгдэхүүн хайх

function searchProducts() {

    let search = document.getElementById("search").value.toLowerCase();

    let products = document.querySelectorAll(".product-card");

    products.forEach(function(product) {

        let name = product.querySelector("h3").textContent.toLowerCase();

        let category = product.dataset.category;

        let matchName = name.includes(search);

        let matchCategory =
            selectedCategory === "all" ||
            selectedCategory === category;

        if (matchName && matchCategory) {

            product.style.display = "";

        } else {

            product.style.display = "none";

        }

    });

}


// Сагсанд бүтээгдэхүүн нэмэх

function addToCart(name, price) {

    let product = cart.find(function(item) {

        return item.name === name;

    });

    if (product) {

        product.quantity++;

    } else {

        cart.push({
            name: name,
            price: price,
            quantity: 1
        });

    }

    saveCart();

    showToast(name + " сагсанд нэмэгдлээ!");

}


// Сагс хадгалах

function saveCart() {

    localStorage.setItem("cart", JSON.stringify(cart));

    showCart();

}


// Сагс харуулах

function showCart() {

    let list = document.getElementById("cartItems");

    list.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach(function(item, index) {

        total += item.price * item.quantity;

        count += item.quantity;

        let card = document.createElement("div");

        card.className = "cart-item";

        let title = document.createElement("h3");

        title.textContent = item.name;

        let price = document.createElement("p");

        price.textContent =
            item.price.toLocaleString() + "₮ × " + item.quantity;

        let minus = document.createElement("button");

        minus.textContent = "−";

        minus.onclick = function() {

            changeQuantity(index, -1);

        };

        let plus = document.createElement("button");

        plus.textContent = "+";

        plus.onclick = function() {

            changeQuantity(index, 1);

        };

        let remove = document.createElement("button");

        remove.textContent = "Устгах";

        remove.onclick = function() {

            cart.splice(index, 1);

            saveCart();

        };

        card.append(title, price, minus, plus, remove);

        list.appendChild(card);

    });

    if (cart.length === 0) {

        list.textContent = "Таны сагс хоосон байна.";

    }

    document.getElementById("cartCount").textContent = count;

    document.getElementById("cartTotal").textContent =
        "Нийт: " + total.toLocaleString() + "₮";

}


// Бүтээгдэхүүний тоо өөрчлөх

function changeQuantity(index, amount) {

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {

        cart.splice(index, 1);

    }

    saveCart();

}


// Сагс нээх

function openCart() {

    document.getElementById("cartPanel").classList.add("show");

    document.getElementById("cartOverlay").classList.add("show");

}


// Сагс хаах

function closeCart() {

    document.getElementById("cartPanel").classList.remove("show");

    document.getElementById("cartOverlay").classList.remove("show");

}


// Захиалах

let orderingCart = false;

function checkout() {

    if (cart.length === 0) {

        showToast("Таны сагс хоосон байна!");

        return;

    }

    let message = "";
    let total = 0;

    cart.forEach(function(item) {

        message += item.name + " × " + item.quantity + "\n";

        total += item.price * item.quantity;

    });

    message += "Нийт үнэ: " + total.toLocaleString() + "₮";

    document.getElementById("serviceType").value =
        "Бүтээгдэхүүн захиалах";

    document.getElementById("message").value = message;

    orderingCart = true;

    closeCart();

    document.getElementById("contact").scrollIntoView({
        behavior: "smooth"
    });

}


// Үйлчилгээ сонгох

function chooseService(service) {

    document.getElementById("serviceType").value = service;

    document.getElementById("message").value = "";

    orderingCart = false;

}


// Хэрэглэгч нэвтэрсэн бол мэдээллийг бөглөх

let user = JSON.parse(localStorage.getItem("currentUser"));

if (user) {

    document.getElementById("name").value = user.name;

    document.getElementById("phone").value = user.phone;

    document.getElementById("address").value = user.address;

}


// Үйлчилгээний хүсэлт хадгалах

let form = document.getElementById("requestForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let request = {

        name: document.getElementById("name").value,

        phone: document.getElementById("phone").value,

        address: document.getElementById("address").value,

        service: document.getElementById("serviceType").value,

        message: document.getElementById("message").value,

        date: new Date().toLocaleDateString(),

        status: "Шинэ хүсэлт"

    };

    requests = JSON.parse(localStorage.getItem("requests")) || [];

    requests.push(request);

    localStorage.setItem("requests", JSON.stringify(requests));

    if (orderingCart &&
        request.service === "Бүтээгдэхүүн захиалах") {

        cart = [];

        saveCart();

    }

    orderingCart = false;

    showToast("Хүсэлт амжилттай хадгалагдлаа!");

    form.reset();

});


// Scroll animation

let elements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    let observer = new IntersectionObserver(function(entries) {

        entries.forEach(function(entry) {

            if (entry.isIntersecting) {

                entry.target.classList.remove("waiting");

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.1
    });

    elements.forEach(function(element) {

        element.classList.add("waiting");

        observer.observe(element);

    });

}


// Хуудас нээгдэхэд сагсыг харуулах

showCart();
