/* =============================================
   BEAUTY SHOP - home.js
   Home Page Logic
   ============================================= */

// Produk unggulan untuk ditampilkan di home
var FEATURED = [
  {
    id: 1, name: "SilkSculpt Serum",
    category: "Skin Care", slug: "skin-care",
    rating: 4.9, priceNew: 525000, priceOld: 1050000, badge: "50% off",
    img: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400&q=80"
  },
  {
    id: 2, name: "SilkSkin Serum",
    category: "Skin Care", slug: "skin-care",
    rating: 4.8, priceNew: 720000, priceOld: 900000, badge: "20% off",
    img: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&q=80"
  },
  {
    id: 5, name: "Smooth Foundation",
    category: "Makeup", slug: "makeup",
    rating: 5.0, priceNew: 300000, priceOld: 600000, badge: "50% off",
    img: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=400&q=80"
  },
  {
    id: 8, name: "Velvet Rose Lip",
    category: "Makeup", slug: "makeup",
    rating: 4.9, priceNew: 150000, priceOld: 300000, badge: "50% off",
    img: "https://images.unsplash.com/photo-1586495777744-4e6232bf2753?w=400&q=80"
  }
];

function formatRupiah(angka) {
  return "Rp" + angka.toLocaleString("id-ID");
}

function renderFeatured() {
  var grid = document.getElementById("featuredGrid");
  if (!grid) return;
  grid.innerHTML = FEATURED.map(function (p, i) {
    var delay = (i * 80) + "ms";
    return '<div class="product-card" style="animation-delay:' + delay + '">' +
      '<div class="product-img-wrap">' +
        '<a href="product.html" style="display:block;height:100%;">' +
          '<img src="' + p.img + '" alt="' + p.name + '" loading="lazy" onerror="this.src=\'https://placehold.co/400x400/e8f0ea/2e6b3e?text=Beauty\'" />' +
        '</a>' +
        '<span class="badge">' + p.badge + '</span>' +
        '<div class="product-actions">' +
          '<button class="action-btn" onclick="showToast(\'Ditambahkan ke wishlist ❤\')" title="Wishlist"><i class="far fa-heart"></i></button>' +
          '<button class="action-btn" onclick="showToast(\'Quick view: ' + p.name + '\')" title="Quick View"><i class="fas fa-expand-alt"></i></button>' +
          '<button class="action-btn" onclick="addToCartHome(' + p.id + ')" title="Tambah ke Keranjang"><i class="fas fa-shopping-bag"></i></button>' +
        '</div>' +
      '</div>' +
      '<div class="product-info">' +
        '<div class="product-top">' +
          '<span class="product-category">' + p.category + '</span>' +
          '<span class="product-rating"><span class="star">★</span> ' + p.rating + '</span>' +
        '</div>' +
        '<a href="product.html" class="product-name" style="display:block;">' + p.name + '</a>' +
        '<div class="product-prices">' +
          '<span class="price-new">' + formatRupiah(p.priceNew) + '</span>' +
          '<span class="price-old">' + formatRupiah(p.priceOld) + '</span>' +
        '</div>' +
        '<button class="add-to-cart-btn" onclick="addToCartHome(' + p.id + ')">Tambah ke Keranjang</button>' +
      '</div>' +
    '</div>';
  }).join("");
}

function addToCartHome(id) {
  var count = document.getElementById("cartCount");
  if (count) count.textContent = parseInt(count.textContent) + 1;
  var p = FEATURED.filter(function (x) { return x.id === id; })[0];
  if (p) showToast('"' + p.name + '" ditambahkan ke keranjang');
}

// Hamburger
document.addEventListener("DOMContentLoaded", function () {
  renderFeatured();
  var hbg = document.getElementById("hamburger");
  if (hbg) {
    hbg.addEventListener("click", function () {
      document.getElementById("mobileNav").classList.toggle("open");
    });
  }
});
