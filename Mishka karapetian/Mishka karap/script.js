// menu
const menuContainer = document.getElementById('menu-container');
const filterBtns = document.querySelectorAll('.filter-btn');


if (menuContainer) {
    fetch('menu.json')
        .then(response => response.json())
        .then(data => {
            displayMenu(data);
            
            filterBtns.forEach(btn => {
                btn.addEventListener('click', (e) => {
                    filterBtns.forEach(b => b.classList.remove('active-btn'));
                    e.target.classList.add('active-btn');

                    const category = e.target.dataset.category;

                    const menuCategory = data.filter(item => {
                        if (category === 'all') {
                            return true;
                        }
                        return item.category === category;
                    });

                    displayMenu(menuCategory);
                });
            });
        })
        .catch(error => console.log('Error loading menu:', error));
}

// function displayMenu(menuItems) {
//     let displayMenu = menuItems.map(item => {
//         return `<div class="menu-item">
//                     <img src="${item.img}" alt="${item.title}">
//                     <div class="item-info">
//                         <h3>${item.title}</h3>
//                         <p class="price">${item.price}₾</p>
//                     </div>
//                 </div>`;
//     });
    
//     displayMenu = displayMenu.join(''); 
//     menuContainer.innerHTML = displayMenu;
// }

function displayMenu(menuItems) {
    let displayMenu = menuItems.map(item => {
        return `<div class="menu-item">
                    <img src="${item.img}" alt="${item.title}">
                    <div class="item-info">
                        <h3>${item.title}</h3>
                        <p class="price">${item.price}₾</p>
                        <button class="btn-main add-to-cart"
                            data-title="${item.title}"
                            data-price="${item.price}"
                            data-img="${item.img}">
                            შეკვეთაში დამატება
                        </button>
                    </div>
                </div>`;
    });

    menuContainer.innerHTML = displayMenu.join('');

    addCartLogic();
}

function addCartLogic() {
    const buttons = document.querySelectorAll('.add-to-cart');

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            const item = {
                title: btn.dataset.title,
                price: btn.dataset.price,
                img: btn.dataset.img
            };

            let cart = JSON.parse(localStorage.getItem('cart')) || [];
            cart.push(item);
            localStorage.setItem('cart', JSON.stringify(cart));

            alert('კერძი დაემატა შეკვეთაში ✅');
        });
    });
}

//შეკვეთა
const orderContainer = document.getElementById('order-container');
const totalPriceEl = document.getElementById('total-price');
const clearCartBtn = document.getElementById('clear-cart');

let cart = JSON.parse(localStorage.getItem('cart')) || [];

function renderCart() {
    if (!orderContainer || !totalPriceEl) return; // безопасность

    if (cart.length === 0) {
        orderContainer.innerHTML = '<p>შეკვეთა ცარიელია 🛒</p>';
        totalPriceEl.textContent = '';
        return;
    }

    let total = 0;
    orderContainer.innerHTML = cart.map(item => {
        total += Number(item.price) || 0;
        return `
            <div class="menu-item">
                <img src="${item.img}">
                <div class="item-info">
                    <h3>${item.title}</h3>
                    <p class="price">${item.price}₾</p>
                </div>
            </div>
        `;
    }).join('');

    totalPriceEl.textContent = `ჯამი: ${total}₾`;
}

renderCart();

if (clearCartBtn) {
    clearCartBtn.addEventListener('click', () => {
        if (confirm('ნამდვილად გსურთ შეკვეთის გასუფთავება?')) {
            cart = [];
            localStorage.removeItem('cart');
            renderCart();
        }
    });
}


// ჯავშანი
const reservationForm = document.getElementById('reservation-form');
const resMessage = document.getElementById('res-message');

if (reservationForm) {
    reservationForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('res-name').value;
        const guests = document.getElementById('res-guests').value;

        if (!name) {
            resMessage.style = "color: red; padding-top: 10px;";
            resMessage.textContent = "სახელის ველი არ უნდა იყოს ცარიელი!";
            return;
        }

        else if (name.match(/[0-9]/)) {
            resMessage.style = "color: red; padding-top: 10px;";
            resMessage.textContent = "სახელი არ უნდა შეიცავდეს ციფრებს!";
            return;
        }

        else if (!guests) {
            resMessage.style = "color: red; padding-top: 10px;";
            resMessage.textContent = "გთხოვთ მიუთითოთ სტუმართა რაოდენობა!";
            return;
        }
        
       
        resMessage.style = "color: green; padding-top: 10px;";
        resMessage.textContent = `მადლობა ${name}, თქვენი მაგიდა ${guests} სტუმარზე დაჯავშნილია!`;
        reservationForm.reset();
        
    });
}


// Login
const loginForm = document.getElementById('login-form');

if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const user = document.getElementById('username').value;
        const pass = document.getElementById('password').value;

        if (user === "user" && pass === "1234") {
            alert("წარმატებით შეხვედით!");
            window.location.href = "index.html";
        } else {
            alert("პაროლი ან მომხმარებელი არასწორია!");
        }
    });
}

const togglePassword = document.getElementById('toggle-password');
const passwordInput = document.getElementById('password');

if (togglePassword && passwordInput) {
    togglePassword.addEventListener('click', () => {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);

        togglePassword.textContent = type === 'password' ? '👁️' : '🙈';
    });
}

// burger
const burger = document.getElementById("burger");
const navMenu = document.getElementById("nav-menu");

burger.addEventListener("click", () => {
    navMenu.classList.toggle("show");
});


const cookieConsent = document.getElementById("cookie-consent");
const acceptBtn = document.getElementById("cookie-accept");
const declineBtn = document.getElementById("cookie-decline");

// Cookie
if (!localStorage.getItem("cookieConsent")) {
  cookieConsent.style.display = "flex";
}

acceptBtn.addEventListener("click", () => {
  localStorage.setItem("cookieConsent", "accepted");
  cookieConsent.style.display = "none";
});

declineBtn.addEventListener("click", () => {
  localStorage.setItem("cookieConsent", "declined");
  cookieConsent.style.display = "none";
});