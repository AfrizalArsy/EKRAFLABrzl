//notif tombol untuk WA
const tombolWA=document.getElementById("waButton");
if (tombolWA) {
    tombolWA.addEventListener("click", function () {
        alert("anda akan diarahkan ke WhatsApp")
    });
}

// untuk instagram
const tombolInstagram=document.getElementById("igButton");
if (tombolInstagram) {
    tombolInstagram.addEventListener("click", function () {
        alert("anda akan diarahkan ke Instagram")
    });
}

// untuk tiktok
const tombolTiktok=document.getElementById("tiktokButton");
if (tombolTiktok) {
    tombolTiktok.addEventListener("click", function () {
        alert("anda akan diarahkan ke Tiktok")
    });
}

//kumpulan const
const header=document.getElementById("headerUtama");

const footer=document.getElementById("mainFooter");

const buttonSelengkapnya=document.getElementById ("lihatSelengkapnya")
const buttonDetailporto=document.querySelector("#detailPorto");


//kumpulan if

if (header) {
    header.innerHTML=
    `<div class="container navbar">
            <strong class="brand">Blacksmith Rizal</strong>
            <nav>
                <ul class="nav-list">
                    <li><a href="/">Home</a></li>
                    <li><a href="/pages/profile">Profile</a></li>
                    <li><a href="/pages/produk">Product</a></li>
                    <li><a href="/pages/order">Order</a></li>
                    <li><a href="/pages/kontak">Contact</a></li>
                </ul>
            </nav>
        </div>`
}

if (footer) {
    footer.innerHTML=
    `   <div>
            <h2>Get in Touch</h2>
        </div>

        <div class="button-group">
            <ul>
                <li class="button button-primary">
                    <a id="tiktokButton" href="https://www.tiktok.com/@zlsycrzn?lang=en" target="_blank">Find Me on Tiktok</a>
                </li>
                <li class="button button-secondary">
                    <a id="igButton" href="https://www.instagram.com/afafafrizal_a/" target="_blank">Find Me on Instagram</a>
                </li>
                <li class="button button-primary">
                    <a id="waButton" href="https://wa.me/082320868293">Find Me on WhatsApp</a>
                </li>
            </ul>
        </div>`
}

if(buttonDetailporto) {
    buttonDetailporto.innerHTML= "Toko kami menyediakan berbagai alat pertanian berkualitas seperti sabit, pacul, dan perlengkapan pertanian lainnya dengan harga terjangkau. Kami juga melayani perbaikan alat pertanian agar peralatan tetap dapat digunakan dengan baik untuk menunjang aktivitas bertani."
}

buttonSelengkapnya?.addEventListener("click", () => {
    if (!buttonDetailporto) return;

    buttonDetailporto.hidden=!buttonDetailporto.hidden;
    buttonSelengkapnya.textContent= buttonDetailporto.hidden ? "Lihat Detail" : "Sembunyikan Detail";
});


//btas step 1 punya data
const dataBarang= [

{
Kategori : "Alat potong",
Produk : "Sabit",
Harga : "Rp. 25000",
Stok : 8 ,
},

{
Kategori : "Alat olah tanah",
Produk : "Cangkul",
Harga : "Rp. 50000",
Stok : 10 ,
},

{
Kategori : "Alat olah tanah",
Produk : "Sekop",
Harga : "Rp. 15000",
Stok : 5 ,
},

{
Kategori : "Pendukung",
Produk : "Ungkal",
Harga : "Rp. 10000",
Stok : 10 ,
}
]

//STEP 2 PERSIAPKAN WADAH
const tabelData =document.getElementById("tabel-data");
// STEP 3 MAPPING DAN RENDER
const dataSaya = dataBarang?.map ((barang)=> {
    return `
    <tr>
    <td>${barang.Kategori}</td>
    <td>${barang.Produk}</td>
    <td>${barang.Harga}</td>
    <td>${barang.Stok}</td>
    </tr>`
}).join("");
// step 4 isi data kedalam wadah
tabelData.innerHTML= dataSaya;
