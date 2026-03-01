let products = [
    {id: 1, name: "Fresh Apples", price: 120, stock: 50},
    {id: 2, name: "Ripe Bananas", price: 80, stock: 30},
    {id: 3, name: "Fresh Tomatoes", price: 140, stock: 25},
    {id: 4, name: "Green Spinach", price: 100, stock: 40}
];

let cart = [];

window.onload = function() {
    showProducts();
    updateCartCount();
};

function showPage(page) {
    document.querySelectorAll('.page').forEach(p => p.style.display = 'none');
    document.getElementById(page).style.display = 'block';
    if(page === 'products') showProducts();
    if(page === 'cart') showCart();
}

function showProducts() {
    let html = '';
    products.forEach(p => {
        html += `
            <div class="product-card">
                <h3>${p.name}</h3>
                <p>₹${p.price}</p>
                <button onclick="addCart(${p.id})">Add to Cart</button>
            </div>
        `;
    });
    document.getElementById('products-grid').innerHTML = html;
}

function addCart(id) {
    let product = products.find(p => p.id === id);
    let item = cart.find(c => c.id === id);
    
    if(item) {
        item.qty += 1;
    } else {
        cart.push({id: id, name: product.name, price: product.price, qty: 1});
    }
    
    updateCartCount();
    alert('Added to cart!');
}

function showCart() {
    let html = '';
    let total = 0;
    
    cart.forEach((item, i) => {
        let subtotal = item.price * item.qty;
        total += subtotal;
        html += `
            <div class="cart-item">
                <h4>${item.name}</h4>
                <p>₹${item.price} x ${item.qty} = ₹${subtotal}</p>
                <button onclick="removeItem(${i})">Remove</button>
            </div>
        `;
    });
    
    document.getElementById('cart-items').innerHTML = html;
    document.getElementById('subtotal').textContent = '₹' + total;
    document.getElementById('tax').textContent = '₹' + Math.floor(total * 0.1);
    document.getElementById('total').textContent = '₹' + Math.floor(total * 1.1);
}

function removeItem(index) {
    cart.splice(index, 1);
    updateCartCount();
    showCart();
}

function updateCartCount() {
    let count = cart.reduce((sum, item) => sum + item.qty, 0);
    document.getElementById('cart-count').textContent = count;
}

document.querySelectorAll('.nav-link').forEach(link => {
    link.onclick = function(e) {
        e.preventDefault();
        let page = this.getAttribute('data-page');
        if(page) showPage(page);
    };
});
