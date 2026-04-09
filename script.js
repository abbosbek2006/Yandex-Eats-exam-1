document.addEventListener("DOMContentLoaded", () => {
  // --- 1. Elementlarni e'lon qilish ---
  const header = document.querySelector(".header");
  const searchInput = document.querySelector(".search-box input");
  const searchBox = document.querySelector(".search-box");
  const clearBtn = document.getElementById("clearBtn");

  const bellIcon = document.getElementById("bellIcon");
  const notificationMenu = document.getElementById("notificationMenu");

  const langIcon = document.getElementById("langIcon");
  const langMenu = document.getElementById("langMenu");
  const langOptions = document.querySelectorAll(".lang-option");

  const userAvatar = document.getElementById("userAvatar");
  const userMenu = document.getElementById("userMenu");

  // --- 2. Header Skroll effekti ---
  if (header) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 20) {
        header.style.background = "rgba(17, 17, 17, 0.95)";
        header.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.5)";
        header.style.backdropFilter = "blur(8px)";
      } else {
        header.style.background = "#111111";
        header.style.boxShadow = "none";
        header.style.backdropFilter = "none";
      }
    });
  }

  // --- 3. Qidiruv paneli mantiqi ---
  if (searchInput && searchBox && clearBtn) {
    searchInput.addEventListener("focus", () => {
      searchBox.style.background = "#2a2a2c";
      searchBox.style.boxShadow = "0 0 0 2px rgba(252, 224, 0, 0.3)";
    });

    searchInput.addEventListener("blur", () => {
      searchBox.style.background = "#212122";
      searchBox.style.boxShadow = "none";
    });

    searchInput.addEventListener("input", function () {
      clearBtn.style.display = this.value.length > 0 ? "block" : "none";
    });
  }

  if (clearBtn && searchInput) {
    clearBtn.addEventListener("click", () => {
      searchInput.value = "";
      clearBtn.style.display = "none";
      searchInput.focus();
    });
  }

  // --- 4. Dropdown menyular (Bell, Lang, Avatar) ---
  const closeAllMenus = () => {
    if (notificationMenu) notificationMenu.classList.remove("active");
    if (langMenu) langMenu.classList.remove("active");
    if (userMenu) userMenu.classList.remove("active");
    const yanaDropdown = document.getElementById("yanaDropdown");
    if (yanaDropdown) yanaDropdown.classList.remove("active");
  };

  // Qo'ng'iroqcha
  if (bellIcon && notificationMenu) {
    bellIcon.addEventListener("click", (e) => {
      e.stopPropagation();
      const isActive = notificationMenu.classList.contains("active");
      closeAllMenus();
      if (!isActive) notificationMenu.classList.add("active");
    });
  }

  // Til tanlash
  if (langIcon && langMenu) {
    langIcon.addEventListener("click", (e) => {
      e.stopPropagation();
      const isActive = langMenu.classList.contains("active");
      closeAllMenus();
      if (!isActive) langMenu.classList.add("active");
    });
  }

  // Profil (Avatar)
  if (userAvatar && userMenu) {
    userAvatar.addEventListener("click", (e) => {
      e.stopPropagation();
      const isActive = userMenu.classList.contains("active");
      closeAllMenus();
      if (!isActive) userMenu.classList.add("active");
    });
  }

  // --- 5. Promo Cards Yaratish ---
  const promoData = [
    {
      type: "text",
      bg: "#fce000",
      title: "RET20",
      text: "-20 000 so'm...",
      img: "https://avatars.mds.yandex.net/get-eda/3503254/c901e74a6211116c47147814838618e7/orig",
      btn: "Nusxalash",
    },
    {
      type: "full-img",
      img: "https://avatars.mds.yandex.net/get-eda/3503254/c901e74a6211116c47147814838618e7/orig",
    },
    {
      type: "text",
      bg: "#fce000",
      title: "GO40",
      text: "-40 000 so'm...",
      img: "https://avatars.mds.yandex.net/get-eda/3503254/c901e74a6211116c47147814838618e7/orig",
      btn: "Nusxa olish",
    },
  ];

  const promoContainer = document.getElementById("promoContainer");
  if (promoContainer) {
    promoData.forEach((item) => {
      const card = document.createElement("div");
      card.className = "promo-card";
      if (item.type === "text") {
        card.style.background = item.bg;
        card.innerHTML = `<div class="card-content"><div><h2>${item.title}</h2><p>${item.text}</p></div><button class="nusxa-btn">${item.btn}</button></div><img src="${item.img}">`;
      } else {
        card.innerHTML = `<img src="${item.img}" style="width:100%; object-fit:cover; border-radius:24px;">`;
      }
      promoContainer.appendChild(card);
    });
  }

  // --- 6. Shops Slider ---
  const shopsSlider = document.getElementById("shopsSlider");
  const nextBtn = document.getElementById("nextBtn");
  const prevBtn = document.getElementById("prevBtn");

  if (shopsSlider && nextBtn && prevBtn) {
    const names = ["Yandex Lavka", "Safia", "Makro", "Vet zoo planeta", "KFC"];
    const colors = ["#00A5FF", "#D9B38C", "#4CAF50", "#FF8C00", "#FF5722"];
    for (let i = 0; i < 20; i++) {
      const shop = document.createElement("div");
      shop.className = "shop-card";
      shop.innerHTML = `<div class="shop-img" style="background:${colors[i % 5]}"><span style="font-weight:bold; font-size:24px; color:white">${names[i % 5]}</span></div><h4>${names[i % 5]}</h4><span>${(i + 1) * 5}-${(i + 2) * 5} daqiqa</span>`;
      shopsSlider.appendChild(shop);
    }

    nextBtn.addEventListener("click", () => {
      shopsSlider.scrollLeft += 300;
      setTimeout(updateButtons, 500);
    });

    prevBtn.addEventListener("click", () => {
      shopsSlider.scrollLeft -= 300;
      setTimeout(updateButtons, 500);
    });

    function updateButtons() {
      prevBtn.style.display = shopsSlider.scrollLeft > 0 ? "flex" : "none";
      const maxScroll = shopsSlider.scrollWidth - shopsSlider.clientWidth;
      nextBtn.style.display =
        shopsSlider.scrollLeft >= maxScroll - 5 ? "none" : "flex";
    }
  }

  const filters = [
    "Hammasi",
    "Olib ketish",
    "Burgerlar",
    "Sushi",
    "Pitsa",
    "Vok",
    "Pasta",
    "Tushlik",
    "Gruziya",
    "Italya",
    "Yana",
  ];

  const filterItems = document.getElementById("filterItems");

  if (filterItems) {
    filters.forEach((f, idx) => {
      const item = document.createElement("div");
      item.className = `filter-item ${idx === 0 ? "active" : ""}`;

      if (f === "Yana") {
        item.id = "yanaBtn";
        item.innerHTML = `${f} <i class="fa-solid fa-chevron-up" style="font-size: 12px; margin-left: 5px;"></i>`;

        const dropdown = document.createElement("div");
        dropdown.className = "yana-dropdown";
        dropdown.id = "yanaDropdown";
        dropdown.innerHTML = `
            <div class="dropdown-item">Rus</div>
            <div class="dropdown-item">O'zbek</div>
            <div class="dropdown-item">Osiyo</div>
            <div class="dropdown-item">Yaponiya</div>
            <div class="dropdown-item">Xitoy</div>
            <div class="dropdown-item">Qahva</div>
            <div class="dropdown-item">Desertlar</div>
        `;
        item.appendChild(dropdown);
      } else {
        item.textContent = f;
      }

      item.addEventListener("click", (e) => {
        if (f !== "Yana") {
          document
            .querySelectorAll(".filter-item")
            .forEach((el) => el.classList.remove("active"));
          item.classList.add("active");
        } else {
          e.stopPropagation();
          const dd = document.getElementById("yanaDropdown");
          if (dd) dd.classList.toggle("active");
        }
      });

      filterItems.appendChild(item);
    });
  }

  document.addEventListener("click", () => {
    const dropdown = document.getElementById("yanaDropdown");
    if (dropdown) dropdown.classList.remove("active");
  });
});