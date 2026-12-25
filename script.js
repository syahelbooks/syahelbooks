// ==========================================
// SYAHEL BOOKS - JAVASCRIPT FINAL REVISI
// ==========================================

// PENGATURAN TOKO
const STORE = {
  whatsapp: "6287846388360",
  instagram: "https://instagram.com/syahelbooks",
  instagramName: "@syahelbooks",
  email: "syahelbooks@gmail.com"
};

// ==========================================
// DATA PRODUK - 21 BUKU
// ==========================================

const products = [
  {
    id: 1,
    title: "Shiomi-Chan Vol. 2",
    author: "Kazurou Inoue",
    category: "Fiksi, Komik",
    price: 15000,
    image: "buku-01.jpg",
    synopsis: "Mengisahkan lanjutan penyamaran Gen Shiomi—bos yakuza terkuat di Jepang—yang terpaksa menjalani kehidupan sebagai siswi SMP bernama Shiomi Iwao demi menghindari ancaman pembunuhan.",
    publisher: "Elex Media Komputindo",
    tahunTerbit: "2021",
    isbn: "9786230027406",
    condition: "Preloved",
    language: "Indonesia"
  },
  {
    id: 2,
    title: "Jagat Bumilangit Pusaka: Mata Malaikat",
    author: "Ganes T.H. dan Fajar Sungging",
    category: "Fiksi, Komik",
    price: 15000,
    image: "buku-02.jpg",
    synopsis: "Runtah, seorang anak yang terlahir buta dan ditolak oleh lingkungannya, berusaha mengubah nasib. Ia melatih kemampuan untuk mengenali keadaan melalui suara hingga menjadikannya kekuatan dalam menghadapi musuh.",
    publisher: "PT. Gramedia Pustaka Utama- M&C!",
    tahunTerbit: "2021",
    isbn: "9786230304880",
    condition: "Preloved",
    language: "Indonesia"
  },
  {
    id: 3,
    title: "Mahasiswa Juga Bisa Kaya: Berbisnis dan Sukses Sejak Mahasiswa",
    author: "Rully Nasrullah & Yanuardi Syukur",
    category: "Non Fiksi, Bisnis dan Keuangan",
    price: 15000,
    image: "buku-03.jpeg",
    synopsis: "Buku ini membahas peluang mahasiswa untuk membangun bisnis sejak masih kuliah, mulai dari menemukan ide usaha, mengembangkan kemampuan berwirausaha, hingga meraih kesuksesan.",
    publisher: "Kataelha",
    tahunTerbit: "2010",
    isbn: "9786029629699",
    condition: "Preloved",
    language: "Indonesia"
  },
  {
    id: 4,
    title: "History of Public Libraries in Great Britain 1845-1975",
    author: "Thomas Kelly",
    category: "Non Fiksi, Sejarah, Old Book",
    price: 150000,
    image: "buku-04.jpeg",
    synopsis: "Membahas sejarah perkembangan perpustakaan umum di Inggris, mulai dari awal pembentukannya hingga perubahan layanan dan perannya dalam kehidupan masyarakat.",
    publisher: "Library Association Publishing",
    tahunTerbit: "1977",
    isbn: "0853652392",
    condition: "Preloved",
    language: "Inggris"
  },
  {
    id: 5,
    title: "Shiomi-Chan Vol. 3",
    author: "Kazurou Inoue",
    category: "Fiksi, Komik",
    price: 15000,
    image: "buku-05.jpg",
    synopsis: "Berbagai kejadian di sekolah membuat Shiomi semakin dekat dengan teman-temannya. Namun, masa lalunya sebagai pemimpin yakuza tetap menjadi bagian dari kehidupannya yang tidak mudah ditinggalkan.",
    publisher: "Elex Media Komputindo",
    tahunTerbit: "2021",
    isbn: "9786230028489",
    condition: "Preloved",
    language: "Indonesia"
  },
  {
    id: 6,
    title: "Craig Kennedy On The Farm",
    author: "Arthur B. Reeve",
    category: "Fiksi, Old Book",
    price: 125000,
    image: "buku-06.jpeg",
    synopsis: "Craig Kennedy, seorang detektif ilmiah, menghadapi persoalan misterius di lingkungan pedesaan dengan memanfaatkan pengamatan, pengetahuan ilmiah, dan penalaran logis.",
    publisher: "Grosset & Dunlap",
    tahunTerbit: "1925",
    isbn: "-",
    condition: "Preloved",
    language: "Inggris"
  },
  {
    id: 7,
    title: "Happiness Is Homemade",
    author: "Puty Puar",
    category: "Fiksi, Pengembangan Diri",
    price: 45000,
    image: "buku-07.jpeg",
    synopsis: "Buku ilustrasi yang mengajak pembaca menemukan kebahagiaan melalui hal-hal sederhana dalam kehidupan sehari-hari, seperti rasa syukur, hubungan dengan orang lain, dan momen kecil yang bermakna.",
    publisher: "PT. Bentang Pustaka",
    tahunTerbit: "2019",
    isbn: "9786024305154",
    condition: "Preloved",
    language: "Indonesia"
  },
  {
    id: 8,
    title: "Shiomi-Chan Vol. 5",
    author: "Kazurou Inoue",
    category: "Fiksi, Komik",
    price: 15000,
    image: "buku-08.jpg",
    synopsis: "Shiomi menghadapi konflik terakhir yang mengancam keselamatan dirinya dan orang-orang terdekatnya. Volume ini menjadi penutup kisah komedi tentang mantan bos yakuza yang menjalani kehidupan sebagai siswi SMP.",
    publisher: "Elex Media Komputindo",
    tahunTerbit: "2021",
    isbn: "9786230030970",
    condition: "Preloved",
    language: "Indonesia"
  },
  {
    id: 9,
    title: "Paradise Lost",
    author: "John Milton",
    category: "Fiksi, Klasik",
    price: 75000,
    image: "buku-09.jpeg",
    synopsis: "Puisi epik tentang pemberontakan Satan, kejatuhan manusia, serta kisah Adam dan Hawa yang terusir dari Taman Eden.",
    publisher: "Norris Book",
    tahunTerbit: "2026",
    isbn: "9786238998234",
    condition: "Baru",
    language: "Inggris"
  },
  {
    id: 10,
    title: "Shiomi-Chan Vol. 4",
    author: "Kazurou Inoue",
    category: "Fiksi, Komik",
    price: 15000,
    image: "buku-10.jpg",
    synopsis: "Kehidupan ganda Shiomi semakin menghadirkan situasi lucu sekaligus menegangkan. Ia berusaha melindungi orang-orang di sekitarnya ketika masalah dari dunia lamanya kembali muncul.",
    publisher: "Elex Media Komputindo",
    tahunTerbit: "2021",
    isbn: "9786230029516",
    condition: "Preloved",
    language: "Indonesia"
  },
  {
    id: 11,
    title: "Shiomi-Chan Vol. 1",
    author: "Kazurou Inoue",
    category: "Fiksi, Komik",
    price: 15000,
    image: "buku-11.jpg",
    synopsis: "Gen Shiomi, bos yakuza yang sedang terancam nyawanya, menjalani operasi plastik dan berubah penampilan menjadi siswi SMP bernama Shiomi. Ia harus beradaptasi dengan kehidupan sekolah yang sangat berbeda dari dunia yakuza.",
    publisher: "Elex Media Komputindo",
    tahunTerbit: "2021",
    isbn: "9786230025877",
    condition: "Preloved",
    language: "Indonesia"
  },
  {
    id: 12,
    title: "Kamu Terlalu Banyak Bercanda",
    author: "Marchella FP",
    category: "Fiksi, Pengembangan Diri",
    price: 45000,
    image: "buku-12.jpeg",
    synopsis: "Berisi kumpulan surat dan catatan Awan selama kurang lebih sepuluh tahun. Melalui tulisan-tulisannya, Awan mengungkapkan kesedihan, kekecewaan, ketakutan, dan proses memahami perasaan sendiri.",
    publisher: "PT. Kebahagiaan Itu Sederhana (KIS)",
    tahunTerbit: "2019",
    isbn: "9786239067106",
    condition: "Preloved",
    language: "Indonesia"
  },
  {
    id: 13,
    title: "The Secret Case of S.H. Vol. 1",
    author: "Kaihei Nakahara",
    category: "Fiksi, Komik",
    price: 15000,
    image: "buku-13.jpg",
    synopsis: "Sebuah kisah misteri yang memperkenalkan kasus-kasus aneh dengan unsur supernatural dan ketegangan. Tokoh-tokohnya mulai menghadapi kejadian yang sulit dijelaskan secara biasa.",
    publisher: "Elex Media Komputindo",
    tahunTerbit: "2015",
    isbn: "9786020271101",
    condition: "Preloved",
    language: "Indonesia"
  },
  {
    id: 14,
    title: "The Secret Case of S.H. Vol. 2",
    author: "Kaihei Nakahara",
    category: "Fiksi, Komik",
    price: 15000,
    image: "buku-14.jpg",
    synopsis: "Misteri yang telah diperkenalkan sebelumnya berlanjut menuju penyelesaian. Berbagai petunjuk dan kejadian supernatural membawa cerita menuju akhir yang penuh ketegangan.",
    publisher: "Elex Media Komputindo",
    tahunTerbit: "2015",
    isbn: "9786020271118",
    condition: "Preloved",
    language: "Indonesia"
  },
  {
    id: 15,
    title: "Notes from Underground",
    author: "Fyodor Dostoevsky",
    category: "Fiksi, Klasik",
    price: 65000,
    image: "buku-15.jpeg",
    synopsis: "Mengisahkan seorang mantan pegawai pemerintah yang mengasingkan diri dari masyarakat. Melalui pemikirannya, pembaca diajak memahami konflik batin, kesepian, dan kritik terhadap kehidupan sosial.",
    publisher: "Bahtera Books",
    tahunTerbit: "2026",
    isbn: "9786349720915",
    condition: "Preloved",
    language: "Inggris"
  },
  {
    id: 16,
    title: "Madame Bovary",
    author: "Gustave Flaubert",
    category: "Fiksi, Klasik",
    price: 80000,
    image: "buku-16.jpeg",
    synopsis: "Emma Bovary merasa tidak puas dengan kehidupan rumah tangganya dan mendambakan kehidupan romantis yang penuh kemewahan. Keinginannya membawa dirinya pada berbagai keputusan yang mengubah hidupnya.",
    publisher: "Norris Book",
    tahunTerbit: "2026",
    isbn: "9786238971336",
    condition: "Baru",
    language: "Inggris"
  },
  {
    id: 17,
    title: "Text Mining - Analisis Medsos, Kekuatan Brand & Intelejen Internet",
    author: "Onno W. Purbo",
    category: "Non Fiksi, Teknologi",
    price: 40000,
    image: "buku-17.jpeg",
    synopsis: "Membahas teknik pengolahan dan analisis data teks dari internet, termasuk media sosial. Buku ini juga mengenalkan penggunaan Python untuk mengambil, mengolah, dan menganalisis informasi digital.",
    publisher: "Penerbit Andi",
    tahunTerbit: "2019",
    isbn: "9789792995183",
    condition: "Preloved",
    language: "Indonesia"
  },
  {
    id: 18,
    title: "Great Expectations",
    author: "Charles Dickens",
    category: "Fiksi, Klasik",
    price: 95000,
    image: "buku-18.jpeg",
    synopsis: "Pip, seorang anak yatim, memperoleh kesempatan untuk mengubah kehidupannya. Dalam perjalanan menuju kehidupan yang lebih baik, ia belajar tentang cinta, persahabatan, ambisi, dan arti menjadi manusia yang baik.",
    publisher: "Norris Book",
    tahunTerbit: "2024",
    isbn: "9786238920327",
    condition: "Baru",
    language: "Inggris"
  },
  {
    id: 19,
    title: "Python untuk Programmer Pemula",
    author: "Jubilee Enterprise",
    category: "Non Fiksi, Teknologi",
    price: 45000,
    image: "buku-19.jpg",
    synopsis: "Panduan dasar untuk mempelajari bahasa pemrograman Python. Pembahasannya meliputi instalasi, struktur program, variabel, fungsi, percabangan, perulangan, modul, hingga pengelolaan database menggunakan Python dan MySQL.",
    publisher: "Elex Media Komputindo",
    tahunTerbit: "2019",
    isbn: "9786020496894",
    condition: "Preloved",
    language: "Indonesia"
  },
  {
    id: 20,
    title: "Hitam Putih",
    author: "Budi Satrio",
    category: "Fiksi",
    price: 35000,
    image: "buku-20.jpeg",
    synopsis: "Mengisahkan kehidupan Dewa, seorang pengacara sukses yang bekerja sebagai partner di sebuah kantor hukum ternama di Jakarta. Di balik kesuksesan karier, kekayaan, dan kehidupan pribadinya yang tampak sempurna, Dewa justru merasakan kehampaan dalam dirinya. Berbagai kasus hukum yang ditanganinya, mulai dari gugatan class action terhadap seorang gubernur hingga konflik aksi mogok buruh di sebuah pabrik, membawanya menghadapi berbagai intrik, persaingan, dan dilema moral. Melalui perjalanan tersebut, Dewa mulai mempertanyakan makna kesuksesan, kebenaran, serta tujuan hidup yang sesungguhnya.",
    publisher: "Literati",
    tahunTerbit: "2012",
    isbn: "9786028740296",
    condition: "Preloved",
    language: "Indonesia"
  },
  {
    id: 21,
    title: "White Nights",
    author: "Fyodor Dostoevsky",
    category: "Fiksi, Klasik",
    price: 40000,
    image: "buku-21.jpeg",
    synopsis: "Seorang pemuda penyendiri bertemu dengan Nastenka pada malam-malam putih di St. Petersburg. Pertemuan tersebut berkembang menjadi hubungan emosional yang dipenuhi harapan dan perasaan cinta.",
    publisher: "Norris Book",
    tahunTerbit: "2025",
    isbn: "9786349606554",
    condition: "Baru",
    language: "Inggris"
  }
];

// ==========================================
// PENGATURAN DASAR
// ==========================================

const $ = id => document.getElementById(id);

let activeCategory = "Semua";
let checkoutItems = null;

function rupiah(value) {
  const number = Number(value);

  if (!Number.isFinite(number)) {
    return "Harga belum diatur";
  }

  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(number);
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function getProduct(id) {
  return products.find(product => product.id === Number(id));
}

// ==========================================
// KERANJANG
// ==========================================

function loadCart() {
  try {
    const saved = JSON.parse(
      localStorage.getItem("syahelBooksCart") || "[]"
    );

    if (!Array.isArray(saved)) return [];

    return saved
      .map(item => ({
        id: Number(item.id),
        quantity: Number(item.quantity ?? item.qty ?? 1)
      }))
      .filter(item =>
        getProduct(item.id) &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0
      );

  } catch {
    return [];
  }
}

let cart = loadCart();

function saveCart() {
  try {
    localStorage.setItem(
      "syahelBooksCart",
      JSON.stringify(cart)
    );
  } catch (error) {
    console.error("Keranjang gagal disimpan:", error);
  }

  renderCart();
}

// ==========================================
// MENAMPILKAN PRODUK
// ==========================================

function renderProducts() {
  const productGrid = $("productGrid");
  const searchInput = $("searchInput");
  const sortSelect = $("sortSelect");
  const productCount = $("productCount");

  if (!productGrid) return;

  const keyword = (searchInput?.value || "")
    .toLowerCase()
    .trim();

  let list = products.filter(product => {
    const productCategories = String(product.category || "")
      .split(",")
      .map(category => category.trim());

    const categoryMatch =
      activeCategory === "Semua" ||
      productCategories.includes(activeCategory);

    const searchMatch =
      `${product.title} ${product.author} ${product.category}`
        .toLowerCase()
        .includes(keyword);

    return categoryMatch && searchMatch;
  });

  if (sortSelect?.value === "low") {
    list.sort((a, b) => a.price - b.price);
  }

  if (sortSelect?.value === "high") {
    list.sort((a, b) => b.price - a.price);
  }

  productGrid.innerHTML = list.length
    ? list.map(product => `
      <article
        class="product-card"
        data-product-id="${product.id}"
        tabindex="0"
        role="button"
        aria-label="Lihat detail ${escapeHTML(product.title)}"
      >

        <div class="product-cover">

          ${product.tag ? `
            <span class="product-tag">
              ${escapeHTML(product.tag)}
            </span>
          ` : ""}

          <img
            class="product-image"
            src="${escapeHTML(product.image)}"
            alt="Sampul buku ${escapeHTML(product.title)}"
            loading="lazy"
            onerror="this.classList.add('image-error')"
          >

        </div>

        <div class="product-info">

          <span class="product-category">
            ${escapeHTML(product.category)}
          </span>

          <h3>${escapeHTML(product.title)}</h3>

          <p class="product-author">
            ${escapeHTML(product.author)}
          </p>

          <p class="product-price">
            ${rupiah(product.price)}
          </p>

          <div class="product-actions">

            <button
              class="add-cart-btn"
              type="button"
              data-add="${product.id}"
            >
              <span>Tambah ke Keranjang</span>
            </button>

            <button
              class="buy-now-btn"
              type="button"
              data-buy="${product.id}"
            >
              <span>Beli Sekarang</span>
            </button>

          </div>

        </div>

      </article>
    `).join("")
    : `
      <p class="no-results">
        Buku belum ditemukan. Coba kata kunci lain.
      </p>
    `;

  if (productCount) {
    productCount.textContent = `${list.length} BOOKS`;
  }
}

// ==========================================
// TAMBAH KE KERANJANG
// ==========================================

function addToCart(id) {
  const product = getProduct(id);
  if (!product) return;

  const item = cart.find(entry => entry.id === product.id);

  if (item) {
    item.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      quantity: 1
    });
  }

  saveCart();
  showToast(`${product.title} ditambahkan ke keranjang`);
}

// ==========================================
// BELI SEKARANG
// ==========================================

function buyNow(id) {
  const product = getProduct(id);
  if (!product) return;

  checkoutItems = [{
    id: product.id,
    quantity: 1
  }];

  closeCart();
  openCheckout(checkoutItems);
}

// ==========================================
// UBAH JUMLAH DAN HAPUS PRODUK
// ==========================================

function changeQty(id, amount) {
  const item = cart.find(entry => entry.id === Number(id));
  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(entry => entry.id !== Number(id));
  }

  saveCart();
}

function removeItem(id) {
  cart = cart.filter(entry => entry.id !== Number(id));
  saveCart();
}

// ==========================================
// TOTAL KERANJANG
// ==========================================

function cartTotal() {
  return cart.reduce((sum, item) => {
    const product = getProduct(item.id);

    return sum + (
      product
        ? product.price * item.quantity
        : 0
    );
  }, 0);
}

function checkoutTotal() {
  const items = checkoutItems || cart;

  return items.reduce((sum, item) => {
    const product = getProduct(item.id);

    return sum + (
      product
        ? product.price * item.quantity
        : 0
    );
  }, 0);
}

// ==========================================
// MENAMPILKAN KERANJANG
// ==========================================

function renderCart() {
  const cartCount = $("cartCount");
  const cartSubtotal = $("cartSubtotal");
  const cartSummary = $("cartSummary");
  const cartItems = $("cartItems");

  if (!cartItems) return;

  const totalQuantity = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  if (cartCount) {
    cartCount.textContent = totalQuantity;
  }

  if (cartSubtotal) {
    cartSubtotal.textContent = rupiah(cartTotal());
  }

  if (cartSummary) {
    cartSummary.hidden = cart.length === 0;
  }

  cartItems.innerHTML = cart.length
    ? cart.map(item => {
        const product = getProduct(item.id);
        if (!product) return "";

        return `
          <div class="cart-row">

            <img
              src="${escapeHTML(product.image)}"
              alt="${escapeHTML(product.title)}"
              onerror="this.style.visibility='hidden'"
            >

            <div class="cart-row-info">

              <h4>${escapeHTML(product.title)}</h4>

              <small>${rupiah(product.price)}</small>

              <div class="quantity">

                <button
                  type="button"
                  data-minus="${product.id}"
                  aria-label="Kurangi jumlah"
                >−</button>

                <span>${item.quantity}</span>

                <button
                  type="button"
                  data-plus="${product.id}"
                  aria-label="Tambah jumlah"
                >+</button>

              </div>

            </div>

            <div class="cart-row-right">

              <span>
                ${rupiah(product.price * item.quantity)}
              </span>

              <button
                type="button"
                class="remove-item"
                data-remove="${product.id}"
              >
                Hapus
              </button>

            </div>

          </div>
        `;
      }).join("")
    : `
      <div class="empty-cart">
        <span>♡</span>
        <h4>Keranjangmu masih kosong.</h4>
        <p>Temukan buku yang ingin kamu bawa pulang.</p>
      </div>
    `;
}

// ==========================================
// KERANJANG DAN CHECKOUT
// ==========================================

function openCart() {
  $("cartDrawer")?.classList.add("open");
  $("overlay")?.classList.add("show");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  $("cartDrawer")?.classList.remove("open");

  if (!$("checkoutModal")?.classList.contains("open")) {
    $("overlay")?.classList.remove("show");
    document.body.style.overflow = "";
  }
}

function openCheckout(items = cart) {
  if (!items || !items.length) return;

  checkoutItems = items.map(item => ({
    id: item.id,
    quantity: item.quantity
  }));

  const total = $("checkoutTotal");

  if (total) {
    total.textContent = rupiah(checkoutTotal());
  }

  $("cartDrawer")?.classList.remove("open");
  $("checkoutModal")?.classList.add("open");
  $("overlay")?.classList.add("show");

  document.body.style.overflow = "hidden";
}

function closeCheckout() {
  $("checkoutModal")?.classList.remove("open");
  checkoutItems = null;

  if (!$("cartDrawer")?.classList.contains("open")) {
    $("overlay")?.classList.remove("show");
    document.body.style.overflow = "";
  }
}

function closePanels() {
  closeCart();
  closeCheckout();
}

// ==========================================
// CHECKOUT WHATSAPP
// ==========================================

function sendOrder(event) {
  event.preventDefault();

  const itemsToOrder = checkoutItems || cart;
  if (!itemsToOrder.length) return;

  const formElement = event.currentTarget;

  if (!formElement.reportValidity()) return;

  const form = new FormData(formElement);

  const name = String(form.get("name") || "").trim();
  const phone = String(form.get("phone") || "").replace(/\D/g, "");
  const address = String(form.get("address") || "").trim();
  const notes = String(form.get("notes") || "").trim();

  if (!/^[0-9]{9,15}$/.test(phone)) {
    alert("Nomor WhatsApp harus terdiri dari 9–15 angka.");
    return;
  }

  const orderLines = itemsToOrder.map(item => {
    const product = getProduct(item.id);
    if (!product) return "";

    return `• ${product.title} (${item.quantity}x) — ${rupiah(
      product.price * item.quantity
    )}`;
  }).filter(Boolean);

  const message = [
    "Halo Syahel Books! Saya ingin memesan buku.",
    "",
    "*DETAIL PEMESANAN*",
    ...orderLines,
    "",
    `*Total sementara: ${rupiah(checkoutTotal())}*`,
    "",
    "*DATA PEMBELI*",
    `Nama: ${name}`,
    `No. WhatsApp: ${phone}`,
    `Alamat: ${address}`,
    `Catatan: ${notes || "-"}`,
    "",
    "Mohon konfirmasi ketersediaan dan ongkir. Terima kasih!"
  ].join("\n");

  const whatsappNumber = STORE.whatsapp.replace(/\D/g, "");

  window.open(
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
    "_blank",
    "noopener,noreferrer"
  );
}

// ==========================================
// FILTER, PENCARIAN, DAN PENGURUTAN
// ==========================================

$("categoryTabs")?.addEventListener("click", event => {
  const button = event.target.closest("button[data-category]");
  if (!button) return;

  activeCategory = button.dataset.category;

  $("categoryTabs")
    .querySelectorAll("button")
    .forEach(tab => {
      tab.classList.toggle("active", tab === button);
    });

  renderProducts();
});

$("searchInput")?.addEventListener("input", renderProducts);
$("sortSelect")?.addEventListener("change", renderProducts);

// ==========================================
// EVENT PRODUK
// ==========================================

$("productGrid")?.addEventListener("click", event => {
  const addButton = event.target.closest("[data-add]");
  const buyButton = event.target.closest("[data-buy]");

  if (addButton) {
    event.stopPropagation();
    addToCart(addButton.dataset.add);
    return;
  }

  if (buyButton) {
    event.stopPropagation();
    buyNow(buyButton.dataset.buy);
    return;
  }

  const card = event.target.closest("[data-product-id]");

  if (card) {
    openBookDetail(card.dataset.productId);
  }
});

$("productGrid")?.addEventListener("keydown", event => {
  if (event.key !== "Enter" && event.key !== " ") return;

  const card = event.target.closest("[data-product-id]");

  if (!card || event.target !== card) return;

  event.preventDefault();
  openBookDetail(card.dataset.productId);
});

// ==========================================
// EVENT KERANJANG
// ==========================================

$("cartItems")?.addEventListener("click", event => {
  const plus = event.target.closest("[data-plus]");
  const minus = event.target.closest("[data-minus]");
  const remove = event.target.closest("[data-remove]");

  if (plus) {
    changeQty(plus.dataset.plus, 1);
  }

  if (minus) {
    changeQty(minus.dataset.minus, -1);
  }

  if (remove) {
    removeItem(remove.dataset.remove);
  }
});

// ==========================================
// EVENT DRAWER DAN CHECKOUT
// ==========================================

$("openCart")?.addEventListener("click", openCart);
$("closeCart")?.addEventListener("click", closeCart);

$("checkoutBtn")?.addEventListener("click", () => {
  openCheckout(cart);
});

$("closeCheckout")?.addEventListener("click", closeCheckout);

$("overlay")?.addEventListener("click", closePanels);

$("checkoutForm")?.addEventListener("submit", sendOrder);

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closePanels();
  }
});

// ==========================================
// NOTIFIKASI
// ==========================================

let toastTimer;

function showToast(message) {
  const toast = $("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 1900);
}

// ==========================================
// KONTAK TOKO
// ==========================================

function setupFooter() {
  const whatsapp = $("footerWhatsapp");
  const email = $("footerEmail");
  const instagram = $("instagramLink");
  const year = $("year");

  if (whatsapp) {
    whatsapp.href = `https://wa.me/${STORE.whatsapp}`;
    whatsapp.textContent = `WhatsApp: ${STORE.whatsapp}`;
  }

  if (email) {
    email.href =
      `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(STORE.email)}`;
    email.textContent = `Email: ${STORE.email}`;
  }

  if (instagram) {
    instagram.href = STORE.instagram;
    instagram.textContent = `Instagram: ${STORE.instagramName}`;
  }

  if (year) {
    year.textContent = new Date().getFullYear();
  }
}

// ==========================================
// DETAIL PRODUK
// ==========================================

function setupProductDetail() {
  const style = document.createElement("style");

  style.textContent = `
    .book-detail-backdrop {
      position: fixed;
      inset: 0;
      z-index: 9998;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 22px;
      background: rgba(20,25,14,.68);
      backdrop-filter: blur(4px);
      overflow-y: auto;
    }

    .book-detail-backdrop.show {
      display: flex;
    }

    .book-detail-modal {
      position: relative;
      width: min(820px,100%);
      max-height: min(90vh,900px);
      overflow-y: auto;
      background: var(--paper,#fffdf7);
      color: var(--ink,#26321c);
      border: 1px solid var(--line,#ded9ca);
      border-radius: 18px;
      padding: clamp(22px,4vw,38px);
      box-shadow: 0 24px 80px rgba(0,0,0,.25);
    }

    .book-detail-close {
      position: sticky;
      top: 0;
      float: right;
      z-index: 2;
      width: 38px;
      height: 38px;
      border: 1px solid var(--line,#ded9ca);
      border-radius: 50%;
      background: var(--cream,#f6f3eb);
      color: var(--ink,#26321c);
      font-size: 23px;
      cursor: pointer;
    }

    .book-detail-layout {
      display: grid;
      grid-template-columns: minmax(150px,.78fr) minmax(0,1.5fr);
      gap: clamp(20px,4vw,36px);
      clear: both;
    }

    .book-detail-cover {
      display: block;
      width: 100%;
      max-height: 390px;
      object-fit: contain;
      object-position: top center;
      border-radius: 10px;
      background: var(--cream,#f6f3eb);
    }

    .book-detail-kicker {
      margin: 0 0 8px;
      color: var(--olive2,#526238);
      font-size: 11px;
      font-weight: 700;
      letter-spacing: .14em;
      text-transform: uppercase;
    }

    .book-detail-title {
      margin: 0 0 7px;
      color: var(--olive,#39491f);
      font-family: var(--serif,Georgia,serif);
      font-size: clamp(25px,4vw,36px);
      line-height: 1.15;
    }

    .book-detail-author {
      margin: 0 0 15px;
      color: var(--muted,#858477);
    }

    .book-detail-price {
      margin: 0 0 22px;
      font-size: 20px;
      font-weight: 700;
      color: var(--olive,#39491f);
    }

    .book-detail-section {
      padding-top: 17px;
      margin-top: 17px;
      border-top: 1px solid var(--line,#ded9ca);
    }

    .book-detail-section h3 {
      margin: 0 0 8px;
      color: var(--olive,#39491f);
      font-family: var(--serif,Georgia,serif);
      font-size: 18px;
    }

    .book-detail-section p {
      margin: 0;
      font-size: 14px;
      line-height: 1.8;
      white-space: pre-line;
    }

    .book-detail-facts {
      display: grid;
      grid-template-columns: repeat(2,minmax(0,1fr));
      gap: 10px 18px;
      margin: 0;
    }

    .book-detail-facts div {
      min-width: 0;
    }

    .book-detail-facts dt {
      margin-bottom: 3px;
      color: var(--muted,#858477);
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: .06em;
    }

    .book-detail-facts dd {
      margin: 0;
      font-size: 13px;
      font-weight: 600;
      overflow-wrap: anywhere;
    }

    /* KONDISI BUKU */
    .book-condition-value {
      display: inline-flex;
      align-items: center;
      width: fit-content;
      padding: 6px 12px;
      border-radius: 20px;
      background: var(--sand,#e9e3d5);
      color: var(--olive,#39491f);
      font-size: 13px;
      font-weight: 700;
    }

    .book-detail-note {
      margin: 25px 0 0;
      color: var(--muted,#858477);
      font-size: 13px;
      line-height: 1.7;
      text-align: center;
    }

    .book-detail-actions {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
      margin-top: 22px;
    }

    .book-detail-add,
    .book-detail-buy {
      width: 100%;
      min-height: 48px;
      border-radius: 0;
      padding: 12px 14px;
      font: inherit;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      transition: .2s ease;
    }

    .book-detail-add {
      border: 1px solid var(--olive,#39491f);
      background: transparent;
      color: var(--olive,#39491f);
    }

    .book-detail-add:hover {
      background: var(--cream,#f6f3eb);
    }

    .book-detail-buy {
      border: 1px solid var(--olive,#39491f);
      background: var(--olive,#39491f);
      color: white;
    }

    .book-detail-buy:hover {
      background: var(--olive2,#526238);
    }

    .product-card:focus-visible {
      outline: 2px solid var(--olive2,#526238);
      outline-offset: 4px;
    }

    @media (max-width:600px) {
      .book-detail-backdrop {
        padding: 10px;
        align-items: flex-start;
      }

      .book-detail-modal {
        margin: 10px 0;
        padding: 18px;
        max-height: none;
      }

      .book-detail-layout {
        grid-template-columns: 105px minmax(0,1fr);
        gap: 15px;
      }

      .book-detail-cover {
        max-height: 175px;
      }

      .book-detail-title {
        font-size: 23px;
      }

      .book-detail-price {
        font-size: 17px;
        margin-bottom: 10px;
      }

      .book-detail-section {
        grid-column: 1 / -1;
      }

      .book-detail-facts {
        grid-template-columns: 1fr 1fr;
      }

      .book-detail-actions {
        grid-template-columns: 1fr 1fr;
        gap: 8px;
      }

      .book-detail-add,
      .book-detail-buy {
        min-height: 46px;
        padding: 10px 7px;
        font-size: 11px;
      }
    }
  `;

  document.head.appendChild(style);

  const backdrop = document.createElement("div");

  backdrop.className = "book-detail-backdrop";
  backdrop.id = "bookDetailBackdrop";
  backdrop.setAttribute("aria-hidden", "true");

  backdrop.innerHTML = `
    <section
      class="book-detail-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bookDetailTitle"
    >

      <button
        class="book-detail-close"
        type="button"
        id="closeBookDetail"
        aria-label="Tutup detail buku"
      >×</button>

      <div class="book-detail-layout">

        <div>
          <img
            class="book-detail-cover"
            id="bookDetailImage"
            alt="Sampul buku"
          >
        </div>

        <div>

          <p class="book-detail-kicker">
            Syahel Books · Detail Buku
          </p>

          <h2
            class="book-detail-title"
            id="bookDetailTitle"
          ></h2>

          <p
            class="book-detail-author"
            id="bookDetailAuthor"
          ></p>

          <p
            class="book-detail-price"
            id="bookDetailPrice"
          ></p>

          <div class="book-detail-section">

            <h3>Sinopsis</h3>

            <p id="bookDetailSynopsis"></p>

          </div>

          <div class="book-detail-section">

            <h3>Detail Produk</h3>

            <dl class="book-detail-facts">

              <div>
                <dt>Judul</dt>
                <dd id="bookDetailFactTitle"></dd>
              </div>

              <div>
                <dt>Penulis</dt>
                <dd id="bookDetailFactAuthor"></dd>
              </div>

              <div>
                <dt>Penerbit</dt>
                <dd id="bookDetailPublisher"></dd>
              </div>

              <div>
                <dt>Tahun Terbit</dt>
                <dd id="bookDetailYear"></dd>
              </div>

              <div>
                <dt>ISBN</dt>
                <dd id="bookDetailISBN"></dd>
              </div>

              <div>
                <dt>Bahasa</dt>
                <dd id="bookDetailLanguage"></dd>
              </div>

              <div>
                <dt>Kategori</dt>
                <dd id="bookDetailCategory"></dd>
              </div>

              <div>
                <dt>Kondisi Buku</dt>
                <dd>
                  <span
                    id="bookDetailCondition"
                    class="book-condition-value"
                  ></span>
                </dd>
              </div>

            </dl>

          </div>

        </div>

      </div>

      <p class="book-detail-note">
        Terima kasih sudah berbelanja di Syahel Books! ♡
      </p>

      <div class="book-detail-actions">

        <button
          class="book-detail-add"
          type="button"
          id="bookDetailAddCart"
        >
          Tambah ke Keranjang
        </button>

        <button
          class="book-detail-buy"
          type="button"
          id="bookDetailBuyNow"
        >
          Beli Sekarang
        </button>

      </div>

    </section>
  `;

  document.body.appendChild(backdrop);

  let selectedBookId = null;

  window.openBookDetail = function(id) {
    const book = getProduct(id);
    if (!book) return;

    selectedBookId = book.id;

    const image = $("bookDetailImage");

    image.style.display = "block";
    image.src = book.image;
    image.alt = `Sampul buku ${book.title}`;

    image.onerror = function() {
      this.style.display = "none";
    };

    $("bookDetailTitle").textContent = book.title;
    $("bookDetailAuthor").textContent = `Oleh ${book.author}`;
    $("bookDetailPrice").textContent = rupiah(book.price);

    $("bookDetailSynopsis").textContent =
      book.synopsis || "Sinopsis belum ditambahkan.";

    $("bookDetailFactTitle").textContent = book.title;
    $("bookDetailFactAuthor").textContent = book.author;

    $("bookDetailPublisher").textContent =
      book.publisher || "Belum ditambahkan.";

    $("bookDetailYear").textContent =
      book.tahunTerbit || "Belum ditambahkan.";

    $("bookDetailISBN").textContent =
      book.isbn || "Belum ditambahkan.";

    $("bookDetailLanguage").textContent =
      book.language || "Belum ditambahkan.";

    $("bookDetailCategory").textContent = book.category;

    // MENAMPILKAN KONDISI BUKU DARI DATA PRODUK
    $("bookDetailCondition").textContent =
      book.condition || "Belum ditentukan.";

    backdrop.classList.add("show");
    backdrop.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    $("closeBookDetail").focus();
  };

  function closeBookDetail() {
    backdrop.classList.remove("show");
    backdrop.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

    selectedBookId = null;
  }

  $("closeBookDetail").addEventListener(
    "click",
    closeBookDetail
  );

  backdrop.addEventListener("click", event => {
    if (event.target === backdrop) {
      closeBookDetail();
    }
  });

  $("bookDetailAddCart").addEventListener("click", () => {
    if (selectedBookId === null) return;

    addToCart(selectedBookId);
    closeBookDetail();
  });

  $("bookDetailBuyNow").addEventListener("click", () => {
    if (selectedBookId === null) return;

    const bookId = selectedBookId;

    closeBookDetail();
    buyNow(bookId);
  });

  document.addEventListener("keydown", event => {
    if (
      event.key === "Escape" &&
      backdrop.classList.contains("show")
    ) {
      closeBookDetail();
    }
  });
}

// ==========================================
// JALANKAN WEBSITE
// ==========================================

setupFooter();
setupProductDetail();

renderProducts();
renderCart();

console.log("Syahel Books berhasil dimuat!");
