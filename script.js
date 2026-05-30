/* =============================================
   BEAUTY SHOP - script.js
   Shop Page — Harga Rupiah + Foto Sesuai Produk
   ============================================= */

var PRODUCTS = [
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
    id: 3, name: "Argan Glow Hair Oil",
    category: "Hair Care", slug: "hair-care",
    rating: 5.0, priceNew: 945000, priceOld: 1350000, badge: "30% off",
    img: "https://images.unsplash.com/photo-1699373381616-6133334e754e?q=80"
  },
  {
    id: 4, name: "Nephrolepis Body Lotion",
    category: "Body Care", slug: "body-care",
    rating: 5.0, priceNew: 675000, priceOld: 750000, badge: "10% off",
    img: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&q=80"
  },
  {
    id: 5, name: "Smooth Foundation",
    category: "Makeup", slug: "makeup",
    rating: 5.0, priceNew: 300000, priceOld: 600000, badge: "50% off",
    img: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=400&q=80"
  },
  {
    id: 6, name: "Smooth Body Cream",
    category: "Body Care", slug: "body-care",
    rating: 5.0, priceNew: 450000, priceOld: 900000, badge: "50% off",
    img: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=400&q=80"
  },
  {
    id: 7, name: "AquaAura Face Mist",
    category: "Skin Care", slug: "skin-care",
    rating: 4.8, priceNew: 450000, priceOld: 900000, badge: "50% off",
    img: "https://images.unsplash.com/photo-1601049676869-702ea24cfd58?w=400&q=80"
  },
  {
    id: 8, name: "Velvet Rose Lip Color",
    category: "Makeup", slug: "makeup",
    rating: 4.9, priceNew: 150000, priceOld: 300000, badge: "50% off",
    img: "https://images.unsplash.com/photo-1706821750093-c32649b934ce?q=80"
  },
  {
    id: 9, name: "Herbal Haven Body Soap",
    category: "Body Care", slug: "body-care",
    rating: 5.0, priceNew: 150000, priceOld: 300000, badge: "50% off",
    img: "https://images.unsplash.com/photo-1617897903246-719242758050?w=400&q=80"
  },
  {
    id: 10, name: "Essence Body Gel",
    category: "Body Care", slug: "body-care",
    rating: 4.8, priceNew: 450000, priceOld: 900000, badge: "50% off",
    img: "https://images.unsplash.com/photo-1620651546004-fec141c54129?q=80"
  },
  {
    id: 11, name: "HydraLuxe Face Serum",
    category: "Skin Care", slug: "skin-care",
    rating: 4.9, priceNew: 300000, priceOld: 600000, badge: "50% off",
    img: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=400&q=80"
  },
  {
    id: 12, name: "OceanMist Moisturizer",
    category: "Skin Care", slug: "skin-care",
    rating: 4.8, priceNew: 300000, priceOld: 600000, badge: "50% off",
    img: "https://images.unsplash.com/photo-1583209814683-c023dd293cc6?w=400&q=80"
  }
];

// ─── FORMAT RUPIAH ────────────────────────────
function formatRupiah(angka) {
  return "Rp" + angka.toLocaleString("id-ID");
}

// ─── STATE ───────────────────────────────────
var currentPage = 1;
var currentFilter = "all";
var currentSort = "default";
var perPage = 12;
var cartCount = 0;
var wishlist = {};

// ─── INIT ────────────────────────────────────
document.addEventListener("DOMContentLoaded", function () {
  // Cek kalau ada filter dari URL (dari halaman home klik kategori)
  var urlParams = new URLSearchParams(window.location.search);
  var cat = urlParams.get("cat");
  if (cat) {
    currentFilter = cat;
    var link = document.querySelector('.filter-list a[data-filter="' + cat + '"]');
    if (link) {
      document.querySelectorAll(".filter-list a[data-filter]").forEach(function (l) { l.classList.remove("active"); });
      link.classList.add("active");
    }
  }
  renderProducts();
  initPriceRange();
  initCategoryFilter();
  initSort();
  initClearAll();
  initHamburger();
});

// ─── FILTER & SORT ───────────────────────────
function getFiltered() {
  var list = PRODUCTS.slice();
  if (currentFilter !== "all") {
    list = list.filter(function (p) { return p.slug === currentFilter; });
  }
  if (currentSort === "low-high") list.sort(function (a, b) { return a.priceNew - b.priceNew; });
  else if (currentSort === "high-low") list.sort(function (a, b) { return b.priceNew - a.priceNew; });
  else if (currentSort === "rating") list.sort(function (a, b) { return b.rating - a.rating; });
  return list;
}

// ─── RENDER PRODUCTS ─────────────────────────
function renderProducts() {
  var list = getFiltered();
  var total = list.length;
  var start = (currentPage - 1) * perPage;
  var page = list.slice(start, start + perPage);
  var grid = document.getElementById("productGrid");
  var rc = document.getElementById("resultCount");

  rc.innerHTML = "Menampilkan " + (total === 0 ? 0 : start + 1) + "-" + Math.min(start + perPage, total) + " dari <strong>" + total + "</strong> produk";

  if (!page.length) {
    grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:60px 0;color:var(--text-light);font-size:15px;">Produk tidak ditemukan.</div>';
    renderPagination(0);
    return;
  }

  grid.innerHTML = page.map(function (p, i) {
    var delay = (i * 60) + "ms";
    var inWish = wishlist[p.id] ? "fas" : "far";
    var wishColor = wishlist[p.id] ? "color:#e05555;" : "";
    return '<div class="product-card" style="animation-delay:' + delay + '">' +
      '<div class="product-img-wrap">' +
        '<a href="product.html" style="display:block;height:100%;">' +
          '<img src="' + p.img + '" alt="' + p.name + '" loading="lazy" onerror="this.src=\'https://placehold.co/400x400/e8f0ea/2e6b3e?text=Beauty\'" />' +
        '</a>' +
        '<span class="badge">' + p.badge + '</span>' +
        '<div class="product-actions">' +
          '<button class="action-btn" onclick="toggleWishlist(' + p.id + ', this)" title="Wishlist"><i class="' + inWish + ' fa-heart" style="' + wishColor + '"></i></button>' +
          '<button class="action-btn" onclick="showToast(\'Quick view: ' + p.name + '\')" title="Quick View"><i class="fas fa-expand-alt"></i></button>' +
          '<button class="action-btn" onclick="addToCart(' + p.id + ')" title="Keranjang"><i class="fas fa-shopping-bag"></i></button>' +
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
        '<button class="add-to-cart-btn" onclick="addToCart(' + p.id + ')">Tambah ke Keranjang</button>' +
      '</div>' +
    '</div>';
  }).join("");

  renderPagination(total);
}

// ─── PAGINATION ───────────────────────────────
function renderPagination(total) {
  var totalPages = Math.max(1, Math.ceil(total / perPage));
  var pn = document.getElementById("pageNumbers");
  pn.innerHTML = "";
  for (var i = 1; i <= Math.min(totalPages, 3); i++) {
    (function (p) {
      var btn = document.createElement("button");
      btn.className = "page-btn" + (p === currentPage ? " active" : "");
      btn.textContent = p;
      btn.onclick = function () { goToPage(p); };
      pn.appendChild(btn);
    })(i);
  }
  if (totalPages > 4) {
    var dots = document.createElement("span");
    dots.className = "ellipsis";
    dots.textContent = "...";
    pn.appendChild(dots);
    (function (p) {
      var btn = document.createElement("button");
      btn.className = "page-btn" + (p === currentPage ? " active" : "");
      btn.textContent = p;
      btn.onclick = function () { goToPage(p); };
      pn.appendChild(btn);
    })(totalPages);
  }
  document.getElementById("prevBtn").disabled = currentPage <= 1;
  document.getElementById("nextBtn").disabled = currentPage >= totalPages;
}

function goToPage(p) {
  currentPage = p;
  renderProducts();
  window.scrollTo({ top: document.querySelector(".shop-main").offsetTop - 80, behavior: "smooth" });
}

document.getElementById("prevBtn").onclick = function () {
  if (currentPage > 1) goToPage(currentPage - 1);
};
document.getElementById("nextBtn").onclick = function () {
  var total = getFiltered().length;
  if (currentPage < Math.ceil(total / perPage)) goToPage(currentPage + 1);
};

// ─── CATEGORY FILTER ─────────────────────────
function initCategoryFilter() {
  document.querySelectorAll(".filter-list a[data-filter]").forEach(function (link) {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      document.querySelectorAll(".filter-list a[data-filter]").forEach(function (l) { l.classList.remove("active"); });
      link.classList.add("active");
      currentFilter = link.getAttribute("data-filter");
      currentPage = 1;
      renderProducts();
    });
  });
}

// ─── SORT ─────────────────────────────────────
function initSort() {
  document.getElementById("sortSelect").addEventListener("change", function () {
    currentSort = this.value;
    currentPage = 1;
    renderProducts();
  });
}

// ─── PRICE RANGE ─────────────────────────────
function initPriceRange() {
  var mn = document.getElementById("rangeMin");
  var mx = document.getElementById("rangeMax");
  function update() {
    var lo = parseInt(mn.value), hi = parseInt(mx.value);
    if (lo > hi) { var t = lo; lo = hi; hi = t; }
    var max = parseInt(mx.max);
    document.getElementById("rangeFill").style.left = (lo / max * 100) + "%";
    document.getElementById("rangeFill").style.right = (100 - hi / max * 100) + "%";
    document.getElementById("priceMin").textContent = "Rp" + lo.toLocaleString("id-ID");
    document.getElementById("priceMax").textContent = "Rp" + hi.toLocaleString("id-ID");
  }
  mn.addEventListener("input", update);
  mx.addEventListener("input", update);
  update();
}

// ─── WISHLIST ─────────────────────────────────
function toggleWishlist(id, btn) {
  var icon = btn.querySelector("i");
  if (wishlist[id]) {
    delete wishlist[id];
    icon.className = "far fa-heart";
    icon.style.color = "";
    showToast("Dihapus dari wishlist");
  } else {
    wishlist[id] = true;
    icon.className = "fas fa-heart";
    icon.style.color = "#e05555";
    showToast("Ditambahkan ke wishlist ❤");
  }
}

// ─── CART ─────────────────────────────────────
function addToCart(id) {
  cartCount++;
  document.getElementById("cartCount").textContent = cartCount;
  var p = PRODUCTS.filter(function (x) { return x.id === id; })[0];
  showToast('"' + p.name + '" ditambahkan ke keranjang 🛍');
}

// ─── FILTER TAGS ─────────────────────────────
function removeFilter(btn) {
  var tag = btn.parentElement;
  tag.style.opacity = "0";
  tag.style.transition = "opacity .2s";
  setTimeout(function () { tag.remove(); }, 200);
}

function initClearAll() {
  document.getElementById("clearAllBtn").addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelectorAll(".filter-tag").forEach(function (t, i) {
      setTimeout(function () {
        t.style.opacity = "0";
        t.style.transition = "opacity .2s";
        setTimeout(function () { t.remove(); }, 200);
      }, i * 60);
    });
  });
}

// ─── TOAST ────────────────────────────────────
var toastTimer;
function showToast(msg) {
  var t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { t.classList.remove("show"); }, 2800);
}

// ─── HAMBURGER ───────────────────────────────
function initHamburger() {
  var hbg = document.getElementById("hamburger");
  if (hbg) {
    hbg.addEventListener("click", function () {
      document.getElementById("mobileNav").classList.toggle("open");
    });
  }
}
