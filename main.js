(function () {
  // ============ BOOK DATA ============
  const allBooks = [
    {
      id: 1,
      title: "The Midnight Library",
      author: "Matt Haig",
      genre: "Fiction",
      price: 24.99,
      originalPrice: 32.0,
      rating: 4.7,
      reviews: 1291,
      stock: "in",
      coverColor: "#2c3e50",
      coverGrad: "linear-gradient(135deg, #2c3e50, #1a252f)",
      desc: "Between life and death there is a library...",
      arrivalDate: "2026-06-15",
    },
    {
      id: 2,
      title: "Dune",
      author: "Frank Herbert",
      genre: "Sci-Fi",
      price: 19.99,
      originalPrice: 27.0,
      rating: 4.8,
      reviews: 2156,
      stock: "in",
      coverColor: "#c0392b",
      coverGrad: "linear-gradient(135deg, #c0392b, #7b241c)",
      desc: "A mythic and emotionally charged hero's journey.",
      arrivalDate: "2026-07-01",
    },
    {
      id: 3,
      title: "Atomic Habits",
      author: "James Clear",
      genre: "Self-Help",
      price: 18.5,
      originalPrice: 24.0,
      rating: 4.9,
      reviews: 3402,
      stock: "low",
      coverColor: "#f39c12",
      coverGrad: "linear-gradient(135deg, #f39c12, #d68910)",
      desc: "Tiny changes, remarkable results.",
      arrivalDate: "2026-06-20",
    },
    {
      id: 4,
      title: "The Alchemist",
      author: "Paulo Coelho",
      genre: "Fiction",
      price: 14.99,
      originalPrice: 19.99,
      rating: 4.6,
      reviews: 5890,
      stock: "in",
      coverColor: "#8e44ad",
      coverGrad: "linear-gradient(135deg, #8e44ad, #6c3483)",
      desc: "A magical fable about following your dream.",
      arrivalDate: "2026-05-10",
    },
    {
      id: 5,
      title: "Sapiens",
      author: "Yuval Noah Harari",
      genre: "History",
      price: 22.0,
      originalPrice: 29.99,
      rating: 4.7,
      reviews: 4100,
      stock: "in",
      coverColor: "#2980b9",
      coverGrad: "linear-gradient(135deg, #2980b9, #1a5276)",
      desc: "A brief history of humankind.",
      arrivalDate: "2026-06-28",
    },
    {
      id: 6,
      title: "The Silent Patient",
      author: "Alex Michaelides",
      genre: "Mystery",
      price: 16.99,
      originalPrice: 22.0,
      rating: 4.5,
      reviews: 1876,
      stock: "low",
      coverColor: "#1e272e",
      coverGrad: "linear-gradient(135deg, #1e272e, #0d1117)",
      desc: "A shocking psychological thriller.",
      arrivalDate: "2026-07-05",
    },
    {
      id: 7,
      title: "Demon Slayer Vol.1",
      author: "Koyoharu Gotouge",
      genre: "Manga",
      price: 12.99,
      originalPrice: 16.99,
      rating: 4.9,
      reviews: 5200,
      stock: "in",
      coverColor: "#e74c3c",
      coverGrad: "linear-gradient(135deg, #e74c3c, #922b21)",
      desc: "The hit manga series begins.",
      arrivalDate: "2026-07-10",
    },
    {
      id: 8,
      title: "Thinking, Fast and Slow",
      author: "Daniel Kahneman",
      genre: "Psychology",
      price: 21.5,
      originalPrice: 28.0,
      rating: 4.6,
      reviews: 2900,
      stock: "in",
      coverColor: "#34495e",
      coverGrad: "linear-gradient(135deg, #34495e, #1c2833)",
      desc: "How we think and make decisions.",
      arrivalDate: "2026-06-12",
    },
    {
      id: 9,
      title: "Pride and Prejudice",
      author: "Jane Austen",
      genre: "Classic",
      price: 11.99,
      originalPrice: 15.99,
      rating: 4.8,
      reviews: 7200,
      stock: "in",
      coverColor: "#c0392b",
      coverGrad: "linear-gradient(135deg, #7b241c, #3e0f0a)",
      desc: "A timeless classic of love and society.",
      arrivalDate: "2026-04-20",
    },
    {
      id: 10,
      title: "1984",
      author: "George Orwell",
      genre: "Dystopian",
      price: 13.5,
      originalPrice: 18.0,
      rating: 4.7,
      reviews: 6500,
      stock: "in",
      coverColor: "#2c3e50",
      coverGrad: "linear-gradient(135deg, #2c3e50, #0f171e)",
      desc: "Big Brother is watching.",
      arrivalDate: "2026-05-15",
    },
    {
      id: 11,
      title: "The Hobbit",
      author: "J.R.R. Tolkien",
      genre: "Fantasy",
      price: 20.0,
      originalPrice: 26.0,
      rating: 4.9,
      reviews: 8900,
      stock: "in",
      coverColor: "#27ae60",
      coverGrad: "linear-gradient(135deg, #27ae60, #1a6e3e)",
      desc: "There and back again.",
      arrivalDate: "2026-07-08",
    },
    {
      id: 12,
      title: "Educated",
      author: "Tara Westover",
      genre: "Memoir",
      price: 17.99,
      originalPrice: 23.99,
      rating: 4.7,
      reviews: 3100,
      stock: "low",
      coverColor: "#d4a017",
      coverGrad: "linear-gradient(135deg, #d4a017, #8b6914)",
      desc: "A memoir of family and self-discovery.",
      arrivalDate: "2026-06-25",
    },
  ];

  // ============ DOM REFS ============
  const navbar = document.getElementById("navbar");
  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobileMenu");
  const mobileOverlay = document.getElementById("mobileOverlay");
  const searchOverlay = document.getElementById("searchOverlay");
  const searchInput = document.getElementById("searchInput");
  const searchSuggestions = document.getElementById("searchSuggestions");
  const searchBtn = document.getElementById("searchBtn");
  const searchClose = document.getElementById("searchClose");
  const cartSidebar = document.getElementById("cartSidebar");
  const cartBtn = document.getElementById("cartBtn");
  const cartItems = document.getElementById("cartItems");
  const cartBadge = document.getElementById("cartBadge");
  const cartTotal = document.getElementById("cartTotal");
  const scrollTopBtn = document.getElementById("scrollTopBtn");
  const wishlistBadge = document.getElementById("wishlistBadge");
  const featuredBooksGrid = document.getElementById("featuredBooksGrid");
  const carouselTrack = document.getElementById("carouselTrack");
  const carouselDots = document.getElementById("carouselDots");
  const carouselPrev = document.getElementById("carouselPrev");
  const carouselNext = document.getElementById("carouselNext");
  const newArrivalsList = document.getElementById("newArrivalsList");
  const heroDots = document.getElementById("heroDots");

  // ============ STATE ============
  let cart = [];
  let wishlist = [];
  let carouselIndex = 0;
  const carouselItemsPerSlide = () =>
    window.innerWidth >= 992 ? 4 : window.innerWidth >= 768 ? 2 : 1;
  const carouselBooks = allBooks.slice(0, 8);

  // ============ NAVBAR SCROLL ============
  function updateNavbar() {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
    if (window.scrollY > 400) {
      scrollTopBtn.classList.add("visible");
    } else {
      scrollTopBtn.classList.remove("visible");
    }
  }
  window.addEventListener("scroll", updateNavbar, { passive: true });

  // ============ MOBILE MENU ============
  function toggleMobileMenu() {
    const isOpen = mobileMenu.classList.contains("open");
    if (isOpen) {
      mobileMenu.classList.remove("open");
      mobileOverlay.classList.remove("open");
      hamburger.classList.remove("active");
      hamburger.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    } else {
      mobileMenu.classList.add("open");
      mobileOverlay.classList.add("open");
      hamburger.classList.add("active");
      hamburger.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
    }
  }
  hamburger.addEventListener("click", toggleMobileMenu);
  mobileOverlay.addEventListener("click", toggleMobileMenu);
  document.querySelectorAll(".mobile-menu a").forEach((link) => {
    link.addEventListener("click", () => {
      if (mobileMenu.classList.contains("open")) toggleMobileMenu();
    });
  });

  // ============ SEARCH ============
  function openSearch() {
    searchOverlay.classList.add("open");
    searchInput.focus();
    document.body.style.overflow = "hidden";
  }

  function closeSearch() {
    searchOverlay.classList.remove("open");
    searchInput.value = "";
    searchSuggestions.innerHTML =
      '<div class="search-empty">Start typing to discover books...</div>';
    document.body.style.overflow = "";
  }
  searchBtn.addEventListener("click", openSearch);
  searchClose.addEventListener("click", closeSearch);
  searchOverlay.addEventListener("click", (e) => {
    if (e.target === searchOverlay) closeSearch();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (searchOverlay.classList.contains("open")) closeSearch();
      if (cartSidebar.classList.contains("open")) toggleCart();
      if (mobileMenu.classList.contains("open")) toggleMobileMenu();
    }
    if ((e.ctrlKey || e.metaKey) && e.key === "k") {
      e.preventDefault();
      openSearch();
    }
  });
  searchInput.addEventListener("input", () => {
    const query = searchInput.value.toLowerCase().trim();
    if (query.length === 0) {
      searchSuggestions.innerHTML =
        '<div class="search-empty">Start typing to discover books...</div>';
      return;
    }
    const results = allBooks.filter(
      (b) =>
        b.title.toLowerCase().includes(query) ||
        b.author.toLowerCase().includes(query) ||
        b.genre.toLowerCase().includes(query),
    );
    if (results.length === 0) {
      searchSuggestions.innerHTML =
        '<div class="search-empty">No books found. Try a different search term.</div>';
    } else {
      searchSuggestions.innerHTML = results
        .map(
          (b) => `
                <div class="search-suggestion-item" tabindex="0" data-id="${b.id}">
                  <div class="sug-img" style="background:${b.coverGrad};border-radius:4px;width:40px;height:56px;display:flex;align-items:center;justify-content:center;color:#fff;font-size:0.55rem;font-weight:700;text-align:center;padding:2px;">${b.title.slice(0, 12)}</div>
                  <div class="sug-info">
                    <div class="sug-title">${b.title}</div>
                    <div class="sug-author">${b.author} • ${b.genre}</div>
                  </div>
                  <span style="color:var(--accent);font-weight:700;">$${b.price.toFixed(2)}</span>
                </div>
              `,
        )
        .join("");
      document.querySelectorAll(".search-suggestion-item").forEach((item) => {
        item.addEventListener("click", () => {
          const id = parseInt(item.dataset.id);
          const book = allBooks.find((b) => b.id === id);
          if (book) addToCart(book);
          closeSearch();
        });
      });
    }
  });

  // ============ CART ============
  function toggleCart() {
    const isOpen = cartSidebar.classList.contains("open");
    if (isOpen) {
      cartSidebar.classList.remove("open");
    } else {
      cartSidebar.classList.add("open");
    }
  }
  cartBtn.addEventListener("click", toggleCart);

  function addToCart(book) {
    cart.push(book);
    updateCartUI();
    cartSidebar.classList.add("open");
    // Brief highlight animation
    const cartBtnEl = cartBtn;
    cartBtnEl.style.transform = "scale(1.3)";
    setTimeout(() => {
      cartBtnEl.style.transform = "scale(1)";
    }, 200);
  }

  function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
  }

  function updateCartUI() {
    cartBadge.textContent = cart.length;
    if (cart.length === 0) {
      cartItems.innerHTML =
        '<div class="cart-empty">Your cart is empty. Start exploring!</div>';
      cartTotal.textContent = "Total: $0.00";
    } else {
      cartItems.innerHTML = cart
        .map(
          (b, i) => `
                <div class="cart-item">
                  <div class="ci-img" style="background:${b.coverGrad};display:flex;align-items:center;justify-content:center;color:#fff;font-size:0.5rem;font-weight:700;text-align:center;padding:4px;">${b.title.slice(0, 10)}</div>
                  <div class="ci-info">
                    <div class="ci-title">${b.title}</div>
                    <div class="ci-price">$${b.price.toFixed(2)}</div>
                  </div>
                  <button class="ci-remove" onclick="window._removeCartItem(${i})" aria-label="Remove item">✕</button>
                </div>
              `,
        )
        .join("");
      const total = cart.reduce((sum, b) => sum + b.price, 0);
      cartTotal.textContent = `Total: $${total.toFixed(2)}`;
    }
  }
  window._removeCartItem = function (index) {
    removeFromCart(index);
  };

  // ============ WISHLIST ============
  function toggleWishlist(bookId) {
    const idx = wishlist.indexOf(bookId);
    if (idx > -1) {
      wishlist.splice(idx, 1);
    } else {
      wishlist.push(bookId);
    }
    wishlistBadge.textContent = wishlist.length;
    renderFeaturedBooks();
    renderCarousel();
  }

  function isWishlisted(bookId) {
    return wishlist.includes(bookId);
  }

  // ============ CREATE BOOK CARD HTML ============
  function createBookCard(book, showSkeleton = false) {
    if (showSkeleton) {
      return `
                <div class="skeleton-card">
                  <div class="skeleton skeleton-cover"></div>
                  <div class="skeleton skeleton-line medium"></div>
                  <div class="skeleton skeleton-line short"></div>
                  <div class="skeleton skeleton-line" style="width:40%;"></div>
                  <div class="skeleton skeleton-line" style="width:70%;height:36px;border-radius:18px;"></div>
                </div>`;
    }
    const liked = isWishlisted(book.id);
    const discountPercent = Math.round(
      (1 - book.price / book.originalPrice) * 100,
    );
    const starsFull = Math.floor(book.rating);
    const stars = "★".repeat(starsFull) + (book.rating % 1 >= 0.5 ? "☆" : "");
    return `
              <div class="book-card fade-in-up" data-id="${book.id}">
                <div class="book-cover-wrap">
                  <div style="width:100%;height:100%;background:${book.coverGrad};display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;text-align:center;padding:16px;font-size:0.9rem;letter-spacing:0.5px;line-height:1.3;">${book.title}</div>
                  ${discountPercent > 0 ? `<span class="badge-save">SAVE ${discountPercent}%</span>` : ""}
                  <button class="wishlist-btn ${liked ? "liked" : ""}" onclick="event.stopPropagation();window._toggleWishlist(${book.id})" aria-label="${liked ? "Remove from wishlist" : "Add to wishlist"}">${liked ? "❤️" : "🤍"}</button>
                </div>
                <div class="book-info">
                  <span class="book-genre">${book.genre}</span>
                  <h3 class="book-title">${book.title}</h3>
                  <span class="book-author">by ${book.author}</span>
                  <div class="book-rating">
                    <span class="stars">${stars}</span>
                    <span>${book.rating}</span>
                    <span class="review-count">(${book.reviews.toLocaleString()})</span>
                  </div>
                  <div class="book-price-row">
                    <span class="book-price">$${book.price.toFixed(2)}</span>
                    ${discountPercent > 0 ? `<span class="book-price-original">$${book.originalPrice.toFixed(2)}</span>` : ""}
                    <span class="stock-badge ${book.stock === "in" ? "stock-in" : "stock-low"}">${book.stock === "in" ? "In Stock" : "Low Stock"}</span>
                  </div>
                </div>
                <button class="add-cart-btn" onclick="event.stopPropagation();window._addToCartById(${book.id})">Add to Cart</button>
              </div>`;
  }
  window._toggleWishlist = function (id) {
    toggleWishlist(id);
  };
  window._addToCartById = function (id) {
    const book = allBooks.find((b) => b.id === id);
    if (book) addToCart(book);
  };

  // ============ RENDER FEATURED BOOKS ============
  function renderFeaturedBooks() {
    const featuredBooks = allBooks.slice(0, 6);
    featuredBooksGrid.innerHTML = featuredBooks
      .map((b) => createBookCard(b))
      .join("");
  }

  // Simulate loading with skeletons
  function loadFeaturedBooksWithSkeleton() {
    featuredBooksGrid.innerHTML = Array(6)
      .fill(null)
      .map(() => createBookCard(null, true))
      .join("");
    setTimeout(() => {
      renderFeaturedBooks();
      // Trigger fade-in animations
      requestAnimationFrame(() => {
        document
          .querySelectorAll("#featuredBooksGrid .fade-in-up")
          .forEach((el) => el.classList.add("visible"));
      });
    }, 1200);
  }

  // ============ CAROUSEL ============
  function renderCarousel() {
    const itemsPerSlide = carouselItemsPerSlide();
    const totalSlides = Math.ceil(carouselBooks.length / itemsPerSlide);
    carouselTrack.innerHTML = carouselBooks
      .map((b) => createBookCard(b))
      .join("");
    carouselDots.innerHTML = "";
    for (let i = 0; i < totalSlides; i++) {
      const dot = document.createElement("span");
      if (i === carouselIndex) dot.classList.add("active");
      dot.addEventListener("click", () => goToSlide(i));
      carouselDots.appendChild(dot);
    }
    updateCarouselPosition();
    // Trigger visibility for new cards
    requestAnimationFrame(() => {
      carouselTrack
        .querySelectorAll(".fade-in-up")
        .forEach((el) => el.classList.add("visible"));
    });
  }

  function updateCarouselPosition() {
    const itemsPerSlide = carouselItemsPerSlide();
    const cardWidth =
      carouselTrack.querySelector(".book-card")?.offsetWidth || 260;
    const gap = 20;
    const offset = -carouselIndex * itemsPerSlide * (cardWidth + gap);
    carouselTrack.style.transform = `translateX(${offset}px)`;
    // Update dots
    const dots = carouselDots.querySelectorAll("span");
    dots.forEach((d, i) => d.classList.toggle("active", i === carouselIndex));
  }

  function goToSlide(index) {
    const itemsPerSlide = carouselItemsPerSlide();
    const totalSlides = Math.ceil(carouselBooks.length / itemsPerSlide);
    carouselIndex = Math.max(0, Math.min(index, totalSlides - 1));
    updateCarouselPosition();
  }

  function nextSlide() {
    const itemsPerSlide = carouselItemsPerSlide();
    const totalSlides = Math.ceil(carouselBooks.length / itemsPerSlide);
    carouselIndex = (carouselIndex + 1) % totalSlides;
    updateCarouselPosition();
  }

  function prevSlide() {
    const itemsPerSlide = carouselItemsPerSlide();
    const totalSlides = Math.ceil(carouselBooks.length / itemsPerSlide);
    carouselIndex = (carouselIndex - 1 + totalSlides) % totalSlides;
    updateCarouselPosition();
  }
  carouselPrev.addEventListener("click", prevSlide);
  carouselNext.addEventListener("click", nextSlide);

  let carouselAutoplay;
  const carouselWrapEl = document.getElementById("carouselWrap");

  function startAutoplay() {
    carouselAutoplay = setInterval(nextSlide, 4000);
  }

  function stopAutoplay() {
    clearInterval(carouselAutoplay);
  }
  carouselWrapEl.addEventListener("mouseenter", stopAutoplay);
  carouselWrapEl.addEventListener("mouseleave", startAutoplay);
  // Touch pause
  carouselWrapEl.addEventListener("touchstart", stopAutoplay, {
    passive: true,
  });
  carouselWrapEl.addEventListener("touchend", () => {
    setTimeout(startAutoplay, 2000);
  });

  // ============ NEW ARRIVALS ============
  function renderNewArrivals() {
    const arrivals = allBooks
      .filter((b) => b.arrivalDate)
      .sort((a, b) => new Date(b.arrivalDate) - new Date(a.arrivalDate))
      .slice(0, 6);
    newArrivalsList.innerHTML = arrivals
      .map(
        (b) => `
              <div class="new-arrival-card fade-in-up">
                <div class="na-cover" style="background:${b.coverGrad};display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;text-align:center;padding:8px;font-size:0.65rem;letter-spacing:0.5px;line-height:1.2;">${b.title}</div>
                <div class="na-info">
                  <h4>${b.title}</h4>
                  <div class="na-date">📅 Arrived: ${new Date(b.arrivalDate).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</div>
                  <p>${b.desc}</p>
                  <span style="font-weight:700;color:var(--primary);">$${b.price.toFixed(2)}</span>
                </div>
              </div>
            `,
      )
      .join("");
    requestAnimationFrame(() => {
      newArrivalsList
        .querySelectorAll(".fade-in-up")
        .forEach((el) => el.classList.add("visible"));
    });
  }

  // ============ HERO SLIDER ============
  const heroSlides = [
    {
      tag: "📖 New Release",
      title: "Discover Your <span>Next</span> Great Read",
      desc: "Step into a world of curated books — from timeless classics to the latest bestsellers. Every page, a new adventure awaits.",
      btn1: "Explore Collection →",
      btn2: "View Best Sellers",
    },
    {
      tag: "☀️ Summer Collection",
      title: "Beach Reads & <span>Sunny</span> Escapes",
      desc: "Pack your bag with page-turners perfect for lazy afternoons. Our summer picks will transport you to paradise.",
      btn1: "Shop Summer Reads →",
      btn2: "See Recommendations",
    },
    {
      tag: "🔍 Mystery Week",
      title: "Unravel the <span>Unknown</span>",
      desc: "Dive into gripping thrillers and mind-bending mysteries. Can you solve the puzzle before the last page?",
      btn1: "Browse Mysteries →",
      btn2: "Top Picks",
    },
    {
      tag: "🗾 Manga Festival",
      title: "Explore <span>Japanese</span> Art",
      desc: "From shonen epics to slice-of-life gems — discover the vibrant world of manga with our curated collection.",
      btn1: "Discover Manga →",
      btn2: "New Releases",
    },
    {
      tag: "🎓 Academic Books",
      title: "Expand Your <span>Knowledge</span>",
      desc: "Serious learning meets accessible reading. Textbooks, research, and reference — all in one place.",
      btn1: "View Academic →",
      btn2: "Subject Guides",
    },
  ];
  let heroSlideIndex = 0;

  function updateHeroSlide(index) {
    heroSlideIndex = index;
    const slide = heroSlides[index];
    const heroContent = document.querySelector(".hero-content");
    heroContent.querySelector(".section-tag").textContent = slide.tag;
    heroContent.querySelector("h1").innerHTML = slide.title;
    heroContent.querySelector("p").textContent = slide.desc;
    heroContent.querySelector(".btn-primary").textContent = slide.btn1;
    heroContent.querySelector(".btn-outline").textContent = slide.btn2;
    document
      .querySelectorAll("#heroDots button")
      .forEach((dot, i) => dot.classList.toggle("active", i === index));
    // Re-trigger animation
    heroContent.classList.remove("visible");
    requestAnimationFrame(() => heroContent.classList.add("visible"));
  }
  heroDots.addEventListener("click", (e) => {
    if (e.target.tagName === "BUTTON") {
      const idx = parseInt(e.target.dataset.slide);
      if (!isNaN(idx)) updateHeroSlide(idx);
    }
  });
  // Auto-rotate hero
  setInterval(() => {
    heroSlideIndex = (heroSlideIndex + 1) % heroSlides.length;
    updateHeroSlide(heroSlideIndex);
  }, 5000);

  // ============ SCROLL TO TOP ============
  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // ============ INTERSECTION OBSERVER ============
  const observerOptions = { threshold: 0.15, rootMargin: "0px 0px -40px 0px" };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  function observeFadeElements() {
    document
      .querySelectorAll(".fade-in-up:not(.visible)")
      .forEach((el) => observer.observe(el));
  }

  // ============ COUNTER ANIMATION ============
  function animateCounters() {
    const counters = [
      {
        el: document.getElementById("statBooks"),
        target: 12500,
        duration: 2000,
      },
      {
        el: document.getElementById("statReaders"),
        target: 48000,
        duration: 2200,
      },
      {
        el: document.getElementById("statAuthors"),
        target: 3200,
        duration: 1800,
      },
      {
        el: document.getElementById("statCountries"),
        target: 94,
        duration: 1500,
      },
    ];
    const aboutSection = document.getElementById("about");
    let animated = false;
    const counterObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !animated) {
          animated = true;
          counters.forEach((c) => {
            const startTime = performance.now();

            function update(now) {
              const elapsed = now - startTime;
              const progress = Math.min(elapsed / c.duration, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              c.el.textContent = Math.floor(eased * c.target).toLocaleString();
              if (progress < 1) requestAnimationFrame(update);
              else c.el.textContent = c.target.toLocaleString();
            }
            requestAnimationFrame(update);
          });
          counterObserver.unobserve(aboutSection);
        }
      },
      { threshold: 0.4 },
    );
    if (document.getElementById("statBooks"))
      counterObserver.observe(aboutSection);
  }

  // ============ NEWSLETTER ============
  document
    .getElementById("newsletterForm")
    .addEventListener("submit", function (e) {
      e.preventDefault();
      const email = document.getElementById("newsletterEmail").value.trim();
      if (email) {
        const btn = this.querySelector(".btn-subscribe");
        const originalText = btn.textContent;
        btn.textContent = "Subscribed! ✓";
        btn.style.background = "#27ae60";
        document.getElementById("newsletterEmail").value = "";
        setTimeout(() => {
          btn.textContent = originalText;
          btn.style.background = "";
        }, 2500);
      }
    });

  // ============ SMOOTH SCROLL FOR NAV LINKS ============
  document.querySelectorAll(".nav-links a, .mobile-menu a").forEach((link) => {
    link.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (href && href.startsWith("#")) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          const offset = navbar.offsetHeight + 20;
          const top =
            target.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: "smooth" });
        }
        // Update active state
        document
          .querySelectorAll(".nav-links a, .mobile-menu a")
          .forEach((l) => l.classList.remove("active"));
        this.classList.add("active");
        document
          .querySelectorAll('.mobile-menu a[href="' + href + '"]')
          .forEach((l) => l.classList.add("active"));
      }
    });
  });

  // ============ RESIZE HANDLER ============
  let resizeTimeout;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      renderCarousel();
      updateCarouselPosition();
    }, 300);
  });

  // ============ INIT ============
  function init() {
    updateNavbar();
    loadFeaturedBooksWithSkeleton();
    renderCarousel();
    renderNewArrivals();
    updateCartUI();
    wishlistBadge.textContent = wishlist.length;
    startAutoplay();
    animateCounters();
    // Observe all fade-in-up elements
    setTimeout(observeFadeElements, 1500);
    // Initial hero slide
    updateHeroSlide(0);
  }

  // Run on DOM ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  console.log(
    "%c📚 BooksterS V2 %cReady %c— Premium Digital Bookstore",
    "font-size:1.2em;font-weight:700;color:#123458;",
    "font-size:1em;color:#27ae60;",
    "color:#718096;",
  );
  console.log(
    "%cDesign Philosophy: Premium • Elegant • Calm • Modern • Readable • Fast • Interactive",
    "color:#D4AF37;font-style:italic;",
  );
})();
