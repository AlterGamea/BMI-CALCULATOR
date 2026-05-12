let cart = [];
let total = 0;

function addToCart(nama, harga) {
    cart.push({ nama, harga });
    total += harga;
    renderCart();
}

function renderCart() {
    const list = document.getElementById("cart-list");
    const totalEl = document.getElementById("total");

    list.innerHTML = "";

    cart.forEach(item => {
        let li = document.createElement("li");
        li.innerText = item.nama + " - Rp " + item.harga;
        list.appendChild(li);
    });

    totalEl.innerText = total;
}

function checkout() {
    if(cart.length === 0){
        alert("Keranjang kosong!");
        return;
    }

    let pesan = "Halo, saya ingin pesan:%0A";

    cart.forEach(item => {
        pesan += "- " + item.nama + "%0A";
    });

    pesan += "Total: Rp " + total;

    let url = "https://wa.me/6285129051089?text=" + pesan;
    window.open(url);
}
