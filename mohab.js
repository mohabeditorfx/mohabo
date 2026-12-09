
const drinks = [
  // COFFEE
  {name:"إسبريسو",desc:"قهوة إيطالية أصلية ومركزة",cat:"coffee",price:45,img:"photo-1510591509098-f4fdc6d0ff04"},
  {name:"دبل إسبريسو",desc:"نكهة قوية لعشاق القهوة",cat:"coffee",price:55,img:"photo-1517701604599-bb29b565090c"},
  {name:"كابتشينو",desc:"قهوة بالحليب ورغوة ناعمة",cat:"coffee",price:65,img:"photo-1570968915860-54d5c301fa9f"},
  {name:"لاتيه",desc:"مزيج القهوة والحليب الكريمي",cat:"coffee",price:70,img:"photo-1461023058943-07fcbe16d735"},
  {name:"موكا",desc:"قهوة وشوكولاتة بطعم رائع",cat:"coffee",price:75,img:"photo-1572286258217-215cf8e5a8a4"},
  {name:"أمريكانو",desc:"قهوة كلاسيكية بطعم غني",cat:"coffee",price:50,img:"photo-1497636577773-f1231844b336"},

  // COLD
  {name:"آيس لاتيه",desc:"لاتيه مثلج ومنعش",cat:"cold",price:75,img:"photo-1517701550927-30cf4ba1dba5"},
  {name:"آيس موكا",desc:"قهوة باردة مع الشوكولاتة",cat:"cold",price:85,img:"photo-1461023058943-07fcbe16d735"},
  {name:"آيس أمريكانو",desc:"قهوة مثلجة بنكهة قوية",cat:"cold",price:60,img:"photo-1517701604599-bb29b565090c"},
  {name:"آيس كراميل",desc:"كراميل وقهوة وحليب",cat:"cold",price:85,img:"photo-1461023058943-07fcbe16d735"},
  {name:"فرابتشينو",desc:"مشروب القهوة المثلجة الكريمي",cat:"cold",price:90,img:"photo-1572490122747-3968b75cc699"},

  // HOT
  {name:"هوت شوكليت",desc:"شوكولاتة ساخنة غنية",cat:"hot",price:65,img:"photo-1542990253-0b8be5b9c0e4"},
  {name:"شاي كلاسيك",desc:"شاي أسود بمذاق مميز",cat:"hot",price:25,img:"photo-1544787219-7f47ccb76574"},
  {name:"شاي أخضر",desc:"شاي أخضر بطعم هادئ",cat:"hot",price:35,img:"photo-1556679343-c7306c1976bc"},
  {name:"هوت فانيليا",desc:"مشروب ساخن بنكهة الفانيليا",cat:"hot",price:60,img:"photo-1541167760496-1628856ab772"},

  // JUICES
  {name:"عصير مانجو",desc:"مانجو بطعم طبيعي ومنعش",cat:"juice",price:55,img:"photo-1605027990121-3a2b9c6d4c37"},
  {name:"عصير فراولة",desc:"فراولة طازجة ولذيذة",cat:"juice",price:50,img:"photo-1513558161293-cdaf765edfd4"},
  {name:"عصير برتقال",desc:"برتقال طازج غني بالنكهة",cat:"juice",price:45,img:"photo-1600271886742-f049cd451bba"},
  {name:"ليمون نعناع",desc:"ليمون منعش مع النعناع",cat:"juice",price:50,img:"photo-1513558161293-cdaf765edfd4"},
  {name:"كوكتيل فواكه",desc:"تشكيلة فواكه مميزة",cat:"juice",price:70,img:"photo-1546173159-315724a31696"},

  // MILKSHAKES
  {name:"ميلك شيك شوكولاتة",desc:"شوكولاتة وحليب وكريمة",cat:"shake",price:85,img:"photo-1572490122747-3968b75cc699"},
  {name:"ميلك شيك فراولة",desc:"فراولة وحليب مثلج",cat:"shake",price:80,img:"photo-1579954115545-a95591f28bfc"},
  {name:"ميلك شيك أوريو",desc:"أوريو مع الحليب والكريمة",cat:"shake",price:95,img:"photo-1572490122747-3968b75cc699"},
  {name:"ميلك شيك فانيليا",desc:"فانيليا كريمية رائعة",cat:"shake",price:80,img:"photo-1579954115545-a95591f28bfc"}
];

const grid = document.getElementById("menu-grid");
const search = document.getElementById("search");
const noResults = document.getElementById("no-results");

let currentCategory = "all";
let currentSearch = "";

// CATEGORY NAMES
const categoryNames = {
  coffee: "COFFEE",
  cold: "COLD DRINKS",
  hot: "HOT DRINKS",
  juice: "FRESH JUICE",
  shake: "MILKSHAKE"
};

// DISPLAY DRINKS
function displayDrinks() {

  grid.innerHTML = "";

  const filtered = drinks.filter(drink => {

      const matchesCategory =
          currentCategory === "all" ||
          drink.cat === currentCategory;

      const matchesSearch =
          drink.name.includes(currentSearch);

      return matchesCategory && matchesSearch;
  });

  noResults.style.display =
      filtered.length === 0 ? "block" : "none";

  filtered.forEach((drink, index) => {

      const card = document.createElement("article");
      card.className = "drink-card";

      const image = `https://images.unsplash.com/${drink.img}?auto=format&fit=crop&w=650&q=85`;

      card.innerHTML = `
          <div class="drink-image">
              <img
                  src="${image}"
                  alt="${drink.name}"
                  loading="lazy"
              >
              <span class="drink-tag">
                  ${categoryNames[drink.cat]}
              </span>
          </div>

          <div class="drink-info">
              <h3>${drink.name}</h3>

              <p>${drink.desc}</p>

              <div class="drink-bottom">
                  <span class="drink-price">
                      ${drink.price}
                      <small>ج.م</small>
                  </span>

                  <button class="order-btn">
                      اطلب الآن ↗
                  </button>
              </div>
          </div>
      `;

      card.querySelector(".order-btn").addEventListener("click", () => {
          orderDrink(drink);
      });

      grid.appendChild(card);
  });
}

// FILTER BUTTONS
document.querySelectorAll(".filter").forEach(button => {

  button.addEventListener("click", () => {

      document.querySelectorAll(".filter").forEach(btn => {
          btn.classList.remove("active");
      });

      button.classList.add("active");

      currentCategory = button.dataset.category;

      displayDrinks();
  });

});

// SEARCH
search.addEventListener("input", () => {

  currentSearch = search.value.trim();

  displayDrinks();

});

// WHATSAPP ORDER
function orderDrink(drink) {

  const phone = "201000000000";

  const message =
      `مرحباً MOHABO ☕\n` +
      `أريد طلب المشروب التالي:\n` +
      `المشروب: ${drink.name}\n` +
      `السعر: ${drink.price} جنيه\n` +
      `شكراً لكم ❤️`;

  const url =
      `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank");

}

// MOBILE MENU
const menuToggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {

  nav.classList.toggle("show");

  menuToggle.textContent =
      nav.classList.contains("show") ? "✕" : "☰";

});

// CLOSE MOBILE MENU AFTER CLICK
nav.querySelectorAll("a").forEach(link => {

  link.addEventListener("click", () => {

      nav.classList.remove("show");
      menuToggle.textContent = "☰";

  });

});

// START WEBSITE
displayDrinks();
