/* =============================================
   BEAUTY SHOP - product.js
   Product Detail Page Logic
   ============================================= */

// ─── GALLERY ─────────────────────────────────
var galleryImgs = [
  "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=700&q=80",
  "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700&q=80",
  "https://images.unsplash.com/photo-1631390144767-a9d9573cbf71?w=700&q=80",
  "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=700&q=80"
];
var currentImg = 0;

function setMainImg(index) {
  currentImg = (index + galleryImgs.length) % galleryImgs.length;
  var mainImg = document.getElementById("mainImg");
  mainImg.style.opacity = "0";
  mainImg.style.transition = "opacity .2s";
  setTimeout(function () {
    mainImg.src = galleryImgs[currentImg];
    mainImg.style.opacity = "1";
  }, 180);
  document.querySelectorAll(".thumb").forEach(function (t, i) {
    t.classList.toggle("active", i === currentImg);
  });
}

document.getElementById("galleryPrev").addEventListener("click", function () {
  setMainImg(currentImg - 1);
});
document.getElementById("galleryNext").addEventListener("click", function () {
  setMainImg(currentImg + 1);
});

document.querySelectorAll(".thumb").forEach(function (thumb, i) {
  thumb.addEventListener("click", function () {
    setMainImg(i);
  });
});

// ─── SIZE SELECTOR ───────────────────────────
document.querySelectorAll(".size-btn").forEach(function (btn) {
  btn.addEventListener("click", function () {
    document.querySelectorAll(".size-btn").forEach(function (b) { b.classList.remove("active"); });
    btn.classList.add("active");
  });
});

// ─── QTY CONTROL ─────────────────────────────
var qty = 4;
document.getElementById("qtyMinus").addEventListener("click", function () {
  if (qty > 1) { qty--; document.getElementById("qtyVal").textContent = qty; }
});
document.getElementById("qtyPlus").addEventListener("click", function () {
  qty++;
  document.getElementById("qtyVal").textContent = qty;
});

// ─── ADD TO CART ─────────────────────────────
document.getElementById("btnAddCart").addEventListener("click", function () {
  var count = document.getElementById("cartCount");
  count.textContent = parseInt(count.textContent) + qty;
  showToast('"SilkSkin Serum" (' + qty + ' item) ditambahkan ke keranjang 🛍');
});

// ─── WISHLIST ────────────────────────────────
var wished = false;
document.getElementById("btnWish").addEventListener("click", function () {
  wished = !wished;
  var icon = this.querySelector("i");
  icon.className = wished ? "fas fa-heart" : "far fa-heart";
  this.classList.toggle("active", wished);
  showToast(wished ? "Ditambahkan ke wishlist ❤" : "Dihapus dari wishlist");
});

// ─── BUY NOW ─────────────────────────────────
document.querySelector(".btn-buynow").addEventListener("click", function () {
  showToast("Mengalihkan ke halaman checkout... 🛒");
});

// ─── TABS ─────────────────────────────────────
document.querySelectorAll(".tab-btn").forEach(function (btn) {
  btn.addEventListener("click", function () {
    document.querySelectorAll(".tab-btn").forEach(function (b) { b.classList.remove("active"); });
    document.querySelectorAll(".tab-content").forEach(function (c) { c.classList.remove("active"); });
    btn.classList.add("active");
    var tabId = "tab-" + btn.getAttribute("data-tab");
    var target = document.getElementById(tabId);
    if (target) target.classList.add("active");
  });
});

// ─── RELATED PRODUCTS ────────────────────────
var RELATED = [
  { id:1,  name:"SilkSculpt Serum",      category:"Skin Care", rating:4.9, priceNew:525000,  priceOld:1050000, badge:"50% off", img:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400&q=80" },
  { id:11, name:"HydraLuxe Face Serum",  category:"Skin Care", rating:4.9, priceNew:300000,  priceOld:600000,  badge:"50% off", img:"https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=400&q=80" },
  { id:12, name:"OceanMist Moisturizer", category:"Skin Care", rating:4.8, priceNew:300000,  priceOld:600000,  badge:"50% off", img:"https://images.unsplash.com/photo-1583209814683-c023dd293cc6?w=400&q=80" },
  { id:7,  name:"AquaAura Face Mist",    category:"Skin Care", rating:4.8, priceNew:450000,  priceOld:900000,  badge:"50% off", img:"https://images.unsplash.com/photo-1601049676869-702ea24cfd58?w=400&q=80" }
];

function formatRupiah(angka) {
  return "Rp" + angka.toLocaleString("id-ID");
}

var relatedGrid = document.getElementById("relatedGrid");
if (relatedGrid) {
  relatedGrid.innerHTML = RELATED.map(function (p, i) {
    var delay = (i * 80) + "ms";
    return '<div class="product-card" style="animation-delay:' + delay + '">' +
      '<div class="product-img-wrap">' +
        '<img src="' + p.img + '" alt="' + p.name + '" loading="lazy" onerror="this.src=\'https://placehold.co/400x400/e8f0ea/2e6b3e?text=Beauty\'" />' +
        '<span class="badge">' + p.badge + '</span>' +
        '<div class="product-actions">' +
          '<button class="action-btn" onclick="showToast(\'Ditambahkan ke wishlist ❤\')" title="Wishlist"><i class="far fa-heart"></i></button>' +
          '<button class="action-btn" onclick="showToast(\'Quick view: ' + p.name + '\')" title="Quick View"><i class="fas fa-expand-alt"></i></button>' +
          '<button class="action-btn" onclick="addRelatedToCart(\'' + p.name + '\')" title="Keranjang"><i class="fas fa-shopping-bag"></i></button>' +
        '</div>' +
      '</div>' +
      '<div class="product-info">' +
        '<div class="product-top">' +
          '<span class="product-category">' + p.category + '</span>' +
          '<span class="product-rating"><span class="star">★</span> ' + p.rating + '</span>' +
        '</div>' +
        '<a href="product.html" class="product-name" style="display:block;">' + p.name + '</a>' +
        '<div class="product-prices"><span class="price-new">' + formatRupiah(p.priceNew) + '</span><span class="price-old">' + formatRupiah(p.priceOld) + '</span></div>' +
        '<button class="add-to-cart-btn" onclick="addRelatedToCart(\'' + p.name + '\')">Tambah ke Keranjang</button>' +
      '</div>' +
    '</div>';
  }).join("");
}

function addRelatedToCart(name) {
  var count = document.getElementById("cartCount");
  count.textContent = parseInt(count.textContent) + 1;
  showToast('"' + name + '" ditambahkan ke keranjang 🛍');
}

// ─── HAMBURGER ───────────────────────────────
var hamburger = document.getElementById("hamburger");
if (hamburger) {
  hamburger.addEventListener("click", function () {
    document.getElementById("mobileNav").classList.toggle("open");
  });
}
