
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
                <dt>Bahasa</dt>
                <dd id="bookDetailLanguage"></dd>
              </div>

              <div>
                <dt>Kategori</dt>
                <dd id="bookDetailCategory"></dd>
              </div>

              <div>
                <dt>Kondisi Buku</dt>
                <dd id="bookDetailCondition"></dd>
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

    $("bookDetailLanguage").textContent =
      book.language || "Belum ditambahkan.";

    $("bookDetailCategory").textContent = book.category;

    $("bookDetailCondition").textContent =
      book.condition || "Belum ditambahkan.";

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
