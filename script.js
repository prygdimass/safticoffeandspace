
/* =========================================
   SAFTI COFFEE AND SPACE
   WEBSITE JAVASCRIPT
========================================= */

// GANTI DENGAN NOMOR WHATSAPP ADMIN
const ADMIN_WA = "628xxxxxxxxxx";


/* =========================================
   1. MENU DATABASE
========================================= */

const menus = [

  // SIGNATURE
  {name:"Arjuna",group:"Signature",cat:"drinks",price:28,desc:"Strong Espresso, Creamer & Milk"},
  {name:"Srikandi",group:"Signature",cat:"drinks",price:28,desc:"Soft Espresso, Creamer & Milk"},
  {name:"Rama",group:"Signature",cat:"drinks",price:28,desc:"Espresso, Milk, Creamer & Palm Sugar"},

  // FLAVOUR COFFEE
  {name:"Caramel Latte",group:"Flavour Coffee",cat:"drinks",hot:25,ice:28},
  {name:"Hazelnut Latte",group:"Flavour Coffee",cat:"drinks",hot:25,ice:28},
  {name:"Vanilla Latte",group:"Flavour Coffee",cat:"drinks",hot:25,ice:28},
  {name:"Salted Caramel Latte",group:"Flavour Coffee",cat:"drinks",hot:27,ice:32},
  {name:"Butterscotch Latte",group:"Flavour Coffee",cat:"drinks",price:28},
  {name:"Baileys Latte",group:"Flavour Coffee",cat:"drinks",price:28},
  {name:"Dirty Matcha",group:"Flavour Coffee",cat:"drinks",price:30},

  // CLASSIC COFFEE
  {name:"Long Black",group:"Classic Coffee",cat:"drinks",hot:22,ice:24},
  {name:"Caffe Latte",group:"Classic Coffee",cat:"drinks",hot:24,ice:26},
  {name:"Cappuccino",group:"Classic Coffee",cat:"drinks",hot:24,ice:26},
  {name:"Vietnam Drip",group:"Classic Coffee",cat:"drinks",hot:24,ice:26},
  {name:"Romano",group:"Classic Coffee",cat:"drinks",price:27},

  // FILTER COFFEE
  {name:"V60 Method",group:"Filter Coffee",cat:"drinks",price:27},
  {name:"Japanese Method",group:"Filter Coffee",cat:"drinks",price:27},

  // NON COFFEE
  {name:"Chocolate Latte",group:"Non-Coffee",cat:"drinks",hot:26,ice:27},
  {name:"Choco Mint",group:"Non-Coffee",cat:"drinks",hot:27,ice:30},
  {name:"Matcha Latte",group:"Non-Coffee",cat:"drinks",hot:26,ice:27},
  {name:"Taro Latte",group:"Non-Coffee",cat:"drinks",hot:26,ice:27},
  {name:"Red Velvet",group:"Non-Coffee",cat:"drinks",hot:26,ice:27},
  {name:"Strawberry Latte",group:"Non-Coffee",cat:"drinks",price:27},

  // FLAVOUR TEA
  {name:"Lemon Tea",group:"Flavour Tea",cat:"drinks",hot:22,ice:25},
  {name:"Mango Tea",group:"Flavour Tea",cat:"drinks",price:25},
  {name:"Lychee Tea",group:"Flavour Tea",cat:"drinks",price:28},
  {name:"Strawberry Tea",group:"Flavour Tea",cat:"drinks",price:25},
  {name:"Peppermint Tea",group:"Flavour Tea",cat:"drinks",price:25},
  {name:"Thai Tea",group:"Flavour Tea",cat:"drinks",price:25},
  {name:"Milk Tea",group:"Flavour Tea",cat:"drinks",price:25},

  // FRAPPE
  {name:"Matcha Vanilla",group:"Frappe",cat:"drinks",price:36},
  {name:"Vanilla Strawberry",group:"Frappe",cat:"drinks",price:36},
  {name:"Mocca Frappe",group:"Frappe",cat:"drinks",price:35},

  // MOCKTAIL
  {name:"Yellow Party",group:"Mocktail",cat:"drinks",price:35},
  {name:"Guardian City",group:"Mocktail",cat:"drinks",price:35},
  {name:"Heavy Rain",group:"Mocktail",cat:"drinks",price:35},
  {name:"Berrylicious",group:"Mocktail",cat:"drinks",price:35},
  {name:"Chee Milk",group:"Mocktail",cat:"drinks",price:35},

  // BITES
  {name:"Super Wings",group:"Bites",cat:"food",price:30},
  {name:"Tahu Cabe Garam",group:"Bites",cat:"food",price:24},
  {name:"French Fries",group:"Bites",cat:"food",price:24},
  {name:"Potato Wedges",group:"Bites",cat:"food",price:24},
  {name:"Cireng Rujak",group:"Bites",cat:"food",price:22},
  {name:"Mozarella Stick",group:"Bites",cat:"food",price:28},
  {name:"Mix Platter",group:"Bites",cat:"food",price:35},
  {name:"Crispy Enoki",group:"Bites",cat:"food",price:24},
  {name:"Pempek Campur",group:"Bites",cat:"food",price:33},

  // DESSERT
  {name:"Croissant Choco",group:"Dessert",cat:"food",price:35},
  {name:"Croissant Matcha",group:"Dessert",cat:"food",price:35},
  {name:"Croissant Beef",group:"Dessert",cat:"food",price:45},
  {name:"Pancake Strawberry",group:"Dessert",cat:"food",price:30},
  {name:"Tiramisu Cake",group:"Dessert",cat:"food",price:30},
  {name:"Japanese Cheese Cake",group:"Dessert",cat:"food",price:32},

  // SOUP
  {name:"Soto Lamongan",group:"Soup",cat:"food",price:33},
  {name:"Tektek Ala Safti",group:"Soup",cat:"food",price:33},
  {name:"Tongseng Chicken",group:"Soup",cat:"food",price:33},
  {name:"Tongseng Beef",group:"Soup",cat:"food",price:39},

  // SWEET APPETIZER
  {name:"Toast Choco",group:"Sweet Appetizer",cat:"food",price:24},
  {name:"Toast Cheese",group:"Sweet Appetizer",cat:"food",price:26},
  {name:"Toast Choco Cheese",group:"Sweet Appetizer",cat:"food",price:28},
  {name:"Banana Choco",group:"Sweet Appetizer",cat:"food",price:24},
  {name:"Banana Cheese",group:"Sweet Appetizer",cat:"food",price:26},
  {name:"Banana Choco Cheese",group:"Sweet Appetizer",cat:"food",price:28},
  {name:"Singkong Thailand",group:"Sweet Appetizer",cat:"food",price:24},
  {name:"Kue Cubit",group:"Sweet Appetizer",cat:"food",price:22},

  // LA PASTA
  {name:"Spaghetti Bolognese",group:"La Pasta",cat:"food",price:39},
  {name:"Spaghetti Carbonara",group:"La Pasta",cat:"food",price:44},
  {name:"Aglio Olio Chicken",group:"La Pasta",cat:"food",price:33},
  {name:"Aglio Olio Beef",group:"La Pasta",cat:"food",price:39},

  // HOT PLATE
  {name:"Mie Ayam Hotplate",group:"Hot Plate",cat:"food",price:28},
  {name:"Sirloin Steak",group:"Hot Plate",cat:"food",price:52},
  {name:"Tenderloin Steak",group:"Hot Plate",cat:"food",price:57},
  {name:"Crispy Chicken Hotplate",group:"Hot Plate",cat:"food",price:35},
  {name:"Dori Fish Hotplate",group:"Hot Plate",cat:"food",price:35},

  // MAIN COURSE
  {name:"Nasi Goreng Original",group:"Main Course",cat:"food",price:35},
  {name:"Nasi Goreng Kampung",group:"Main Course",cat:"food",price:37},
  {name:"Nasi Goreng Seafood",group:"Main Course",cat:"food",price:44},
  {name:"Ricebowl Chicken",group:"Main Course",cat:"food",price:33},
  {name:"Ricebowl Dori",group:"Main Course",cat:"food",price:33},
  {name:"Ricebowl Beef",group:"Main Course",cat:"food",price:39},
  {name:"Potato Baked Chicken",group:"Main Course",cat:"food",price:40},
  {name:"Cordon Bleu Chicken",group:"Main Course",cat:"food",price:44},
  {name:"Cordon Bleu Beef",group:"Main Course",cat:"food",price:50},

  // HEALTHY FOOD
  {name:"Pakcoy Saos Tiram",group:"Healthy Food",cat:"food",price:22},
  {name:"Buncis Saos Tiram",group:"Healthy Food",cat:"food",price:22},

  // ADDITIONAL
  {name:"Nasi Putih",group:"Additional",cat:"food",price:6},
  {name:"Kerupuk",group:"Additional",cat:"food",price:5},
  {name:"Emping",group:"Additional",cat:"food",price:5},
  {name:"Telur",group:"Additional",cat:"food",price:5}
];


/* =========================================
   2. BUFFET PACKAGES
========================================= */

const buffetPackages = [
  {
    name:"Paket A",
    price:"Rp45.000 / pax",
    items:[
      "Nasi Goreng",
      "Ayam Goreng Crispy (Chiklin)",
      "Buncis Tumis Bawang Putih",
      "Telur Mata Sapi / Telur Dadar",
      "Pisang"
    ]
  },
  {
    name:"Paket B",
    price:"Rp50.000 / pax",
    items:[
      "Pilihan ayam: Chicken Blackpepper, Teriyaki, Curry, Asam Manis, Goreng Mentega, Serundeng",
      "Pilihan sayur: Kentang Mustofa, Soup Cabe Ijo, Mie Goreng, Capcay / Sapo Tahu, Pakcoy Saus Tiram, Karedok",
      "Soup: Cream Soup, Soto Ayam, Tongseng Ayam",
      "Buah: Pisang, Semangka, Pepaya"
    ]
  },
  {
    name:"Paket C",
    price:"Rp55.000 / pax",
    items:[
      "Daging: Beef Blackpepper, Beef Teriyaki, Beef Curry",
      "Pilihan sayur: Kentang Mustofa, Soup Cabe Ijo, Mie Goreng, Capcay / Sapo Tahu, Pakcoy Saus Tiram, Karedok",
      "Soup: Cream Soup, Soto Ayam, Tongseng Ayam",
      "Buah: Pisang, Semangka, Pepaya"
    ]
  },
  {
    name:"Paket D",
    price:"Rp65.000 / pax",
    items:[
      "Pilihan ayam: Chicken Blackpepper, Teriyaki, Curry, Asam Manis, Goreng Mentega, Serundeng",
      "Pilihan daging: Beef Blackpepper, Teriyaki, Curry",
      "Pilihan sayur: Kentang Mustofa, Soup Cabe Ijo, Mie Goreng, Capcay / Sapo Tahu, Pakcoy Saus Tiram, Karedok",
      "Soup: Cream Soup, Soto Ayam, Tongseng Ayam",
      "Buah: Pisang, Semangka, Pepaya"
    ]
  }
];


/* =========================================
   3. KARAOKE PACKAGES
========================================= */

const karaokePackages = [
  {
    name:"Small Group",
    capacity:"1–3 Orang",
    price:"Rp150.000",
    items:[
      "1 Pitcher Minuman",
      "1 Porsi Snack",
      "Extend Rp75.000 / jam"
    ]
  },
  {
    name:"Medium Group",
    capacity:"4–7 Orang",
    price:"Rp250.000",
    items:[
      "2 Pitcher Minuman",
      "2 Porsi Snack",
      "Extend Rp75.000 / jam"
    ]
  },
  {
    name:"Large Group",
    capacity:"8–12 Orang",
    price:"Rp350.000",
    items:[
      "3 Pitcher Minuman",
      "3 Porsi Snack",
      "Extend Rp75.000 / jam"
    ]
  },
  {
    name:"Extra Large Group",
    capacity:"13–20 Orang",
    price:"Rp450.000",
    items:[
      "4 Pitcher Minuman",
      "4 Porsi Snack",
      "Extend Rp100.000 / jam"
    ]
  }
];


/* =========================================
   4. COWORKING PACKAGES
========================================= */

const coworkingPackages = [
  {
    name:"Meeting Room",
    capacity:"1–10 Orang",
    price:"Rp400.000",
    desc:"Paket sewa ruang meeting.",
    items:[
      "TV 55 inci",
      "Full AC",
      "Wi-Fi",
      "Speaker"
    ]
  },
  {
    name:"Large Meeting Room",
    capacity:"1–20 Orang",
    price:"Rp550.000",
    desc:"Paket sewa ruang meeting kapasitas besar.",
    items:[
      "2 Unit TV 55 inci",
      "Full AC",
      "Wi-Fi",
      "Speaker"
    ]
  },
  {
    name:"Private Office",
    capacity:"1–4 Orang",
    price:"Rp3.000.000 / bulan",
    desc:"Ruang kerja privat bulanan.",
    items:[
      "Full AC",
      "Wi-Fi",
      "Listrik",
      "Air & Kebersihan",
      "Free Meeting Room 1x/bulan"
    ]
  }
];


/* =========================================
   5. MENU RENDERING
========================================= */

const container = document.getElementById("menu-container");
const searchInput = document.getElementById("search-input");
const menuCount = document.getElementById("menu-count");
const emptyMessage = document.getElementById("empty-message");

let activeCategory = "all";

function formatPrice(value) {
  return "Rp" + (value * 1000).toLocaleString("id-ID");
}

function renderMenu() {

  if (!container || !searchInput) return;

  const keyword = searchInput.value.toLowerCase().trim();

  const filtered = menus.filter(item => {

    const matchCategory =
      activeCategory === "all" ||
      item.cat === activeCategory;

    const matchSearch =
      item.name.toLowerCase().includes(keyword) ||
      item.group.toLowerCase().includes(keyword) ||
      (item.desc || "").toLowerCase().includes(keyword);

    return matchCategory && matchSearch;
  });

  if (menuCount) {
    menuCount.textContent = filtered.length + " ITEMS";
  }

  if (emptyMessage) {
    emptyMessage.hidden = filtered.length !== 0;
  }

  container.innerHTML = "";

  const groups = [...new Set(filtered.map(item => item.group))];

  groups.forEach(group => {

    const groupItems = filtered.filter(item => item.group === group);

    const section = document.createElement("section");
    section.className = "menu-group";

    const heading = document.createElement("div");
    heading.className = "group-header";

    const groupTitle = document.createElement("h3");
    groupTitle.textContent = group;

    const line = document.createElement("div");
    line.className = "group-line";

    const size = document.createElement("span");
    size.className = "group-size";
    size.textContent = groupItems.length + " ITEMS";

    heading.append(groupTitle, line, size);

    const grid = document.createElement("div");
    grid.className = "menu-grid";

    groupItems.forEach(item => {

      const card = document.createElement("article");
      card.className = "menu-card";

      const name = document.createElement("h4");
      name.textContent = item.name;

      const description = document.createElement("p");
      description.className = "menu-description";
      description.textContent = item.desc || "";

      const prices = document.createElement("div");
      prices.className = "menu-price";

      if (item.hot && item.ice) {

        prices.innerHTML = `
          <div class="price-tag">
            <small>HOT</small>${formatPrice(item.hot)}
          </div>
          <div class="price-tag">
            <small>ICE</small>${formatPrice(item.ice)}
          </div>
        `;

      } else {

        const price = document.createElement("div");
        price.className = "price-tag";
        price.textContent = formatPrice(item.price);
        prices.appendChild(price);

      }

      card.append(name);
      if (item.desc) card.append(description);
      card.append(prices);
      grid.appendChild(card);

    });

    // Kategori bisa dibuka-tutup. Saat mencari, semua terbuka.
    heading.tabIndex = 0;
    heading.setAttribute("role", "button");

    const setOpen = open => {
      grid.hidden = !open;
      heading.setAttribute("aria-expanded", String(open));
    };

    setOpen(keyword !== "");

    heading.addEventListener("click", () => setOpen(grid.hidden));
    heading.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        setOpen(grid.hidden);
      }
    });

    section.append(heading, grid);
    container.appendChild(section);

  });

}


/* =========================================
   6. CATEGORY FILTER
========================================= */

document.querySelectorAll(".category-btn").forEach(button => {

  button.addEventListener("click", () => {

    document.querySelectorAll(".category-btn")
      .forEach(btn => btn.classList.remove("active"));

    button.classList.add("active");

    activeCategory = button.dataset.category;

    renderMenu();

  });

});


/* =========================================
   7. SEARCH MENU
========================================= */

if (searchInput) {
  searchInput.addEventListener("input", renderMenu);
}


/* =========================================
   8. SERVICE MODAL
========================================= */

const modal = document.getElementById("service-modal");
const modalTitle = document.getElementById("modal-title");
const modalContent = document.getElementById("modal-content");
const modalEyebrow = document.getElementById("modal-eyebrow");
const modalBook = document.getElementById("modal-book");

let currentService = "";

const services = {

  buffet: {
    title:"Buffet Packages",
    eyebrow:"SAFTI DINING",
    packages:buffetPackages
  },

  karaoke: {
    title:"Karaoke & Lounge",
    eyebrow:"SAFTI ENTERTAINMENT",
    packages:karaokePackages
  },

  coworking: {
    title:"Co-working Space",
    eyebrow:"SAFTI WORKSPACE",
    packages:coworkingPackages
  }

};


function openService(serviceName) {

  const service = services[serviceName];

  if (!service || !modal) return;

  currentService = serviceName;

  modalTitle.textContent = service.title;
  modalEyebrow.textContent = service.eyebrow;

  modalContent.innerHTML = "";

  service.packages.forEach(pkg => {

    const item = document.createElement("div");
    item.className = "package-item";

    const title = document.createElement("h4");
    title.textContent = pkg.name;

    const capacity = document.createElement("p");
    capacity.textContent = pkg.capacity || pkg.desc || "";

    const price = document.createElement("strong");
    price.textContent = pkg.price;

    const description = document.createElement("p");
    description.textContent = pkg.desc || "";

    const details = document.createElement("p");
    details.textContent = pkg.items.map(x => "• " + x).join("\n");
    details.style.whiteSpace = "pre-line";

    item.append(title, capacity, price, description, details);
    modalContent.appendChild(item);

  });

  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

}


function closeService() {

  if (!modal) return;

  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";

}


document.querySelectorAll("[data-open]").forEach(button => {

  button.addEventListener("click", () => {
    openService(button.dataset.open);
  });

});


document.getElementById("modal-close")
  ?.addEventListener("click", closeService);

document.getElementById("modal-x")
  ?.addEventListener("click", closeService);


modal?.addEventListener("click", event => {

  if (event.target.classList.contains("modal-backdrop")) {
    closeService();
  }

});


document.addEventListener("keydown", event => {

  if (event.key === "Escape") {
    closeService();
  }

});


/* =========================================
   9. WHATSAPP ADMIN
========================================= */

function contactAdmin(serviceName = "SAFTI") {

  if (!/^62\d{8,15}$/.test(ADMIN_WA)) {

    alert("Nomor WhatsApp admin belum diatur!");

    return;

  }

  const message =
    `Halo Admin SAFTI! Saya ingin bertanya mengenai ${serviceName}. Mohon informasi lebih lanjut. Terima kasih.`;

  const url =
    "https://wa.me/" + ADMIN_WA +
    "?text=" + encodeURIComponent(message);

  window.open(url, "_blank", "noopener,noreferrer");

}


modalBook?.addEventListener("click", () => {

  const names = {
    buffet:"Buffet Packages",
    karaoke:"Karaoke & Lounge",
    coworking:"Co-working Space"
  };

  contactAdmin(names[currentService] || "SAFTI");

});


document.getElementById("contact-admin")
  ?.addEventListener("click", () => {
    contactAdmin();
  });


/* =========================================
   10. MOBILE NAVIGATION
========================================= */

const mobileMenu = document.getElementById("mobile-menu");
const navLinks = document.getElementById("nav-links");

mobileMenu?.addEventListener("click", () => {

  navLinks?.classList.toggle("open");

});


navLinks?.querySelectorAll("a").forEach(link => {

  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });

});


/* =========================================
   11. INITIALIZE WEBSITE
========================================= */

renderMenu();

console.log("SAFTI Coffee and Space website loaded!");
