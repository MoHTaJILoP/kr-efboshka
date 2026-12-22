const products = {
  shoes: {
    name: "Беговые кроссовки",
    subtitle: "Лёгкая спортивная обувь",
    description: "Удобные и лёгкие кроссовки для бега, тренировок и повседневного использования.",
    price: 6990,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1000",
    alt: "Красные беговые кроссовки",
    characteristics: [["Тип", "Беговые кроссовки"], ["Материал", "Текстиль и синтетика"], ["Цвет", "Красный"], ["Назначение", "Бег и фитнес"]]
  },
  equipment: {
    name: "Набор гантелей",
    subtitle: "Инвентарь для силовых тренировок",
    description: "Набор гантелей для силовых занятий дома и в спортивном зале.",
    price: 3490,
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=1000",
    alt: "Гантели для тренировок",
    characteristics: [["Тип", "Набор гантелей"], ["Материал", "Металл и покрытие"], ["Цвет", "Чёрный"], ["Назначение", "Силовые тренировки"]]
  },
  clothes: {
    name: "Коврик для фитнеса",
    subtitle: "Коврик для занятий и растяжки",
    description: "Удобный коврик для йоги, растяжки, фитнеса и домашних тренировок.",
    price: 1590,
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=1000",
    alt: "Коврик для фитнеса",
    characteristics: [["Тип", "Фитнес-коврик"], ["Материал", "Вспененный материал"], ["Цвет", "Разноцветный"], ["Назначение", "Йога, фитнес и растяжка"]]
  },
  backpack: {
    name: "Спортивный рюкзак",
    subtitle: "Вместительный рюкзак для тренировок",
    description: "Практичный рюкзак для спортивной формы, обуви и необходимых аксессуаров.",
    price: 2490,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=1000",
    alt: "Спортивный рюкзак",
    characteristics: [["Тип", "Спортивный рюкзак"], ["Материал", "Текстиль"], ["Цвет", "Тёмный"], ["Назначение", "Переноска спортивных вещей"]]
  },
  fitball: {
    name: "Фитбол",
    subtitle: "Гимнастический мяч для тренировок",
    description: "Мяч для фитнеса, растяжки, упражнений на баланс и укрепления мышц.",
    price: 1990,
    image: "https://i5.walmartimages.com/seo/Premium-Fitness-Ball-Strap-Stability-Core-Strength-Balance-Trainer-Home-Gym-Physical-Therapy-Anti-Burst-Non-Slip-Exercise-Ball-65cm_af1aae89-0e4b-4571-9ef5-f5d459aedc83.58237393dde73d3686136eae5f6843cb.jpeg?odnBg=FFFFFF&odnHeight=573&odnWidth=573",
    alt: "Синий гимнастический фитбол",
    characteristics: [["Тип", "Гимнастический мяч"], ["Материал", "Эластичный материал"], ["Цвет", "Синий"], ["Назначение", "Фитнес и упражнения на баланс"]]
  },
  "jump-rope": {
    name: "Скакалка",
    subtitle: "Компактный инвентарь для кардиотренировок",
    description: "Скакалка для кардиотренировок, разминки и развития выносливости.",
    price: 790,
    image: "https://static.ananas.rs/assets/categories/sport_i_rekreacija/sprave_za_vezbanje/ostali_rekviziti.jpg",
    alt: "Спортивная скакалка",
    characteristics: [["Тип", "Скакалка"], ["Материал", "Синтетический шнур и ручки"], ["Цвет", "Синий"], ["Назначение", "Кардиотренировки"]]
  },
  "shirt": { name: "Футболка спортивная", subtitle: "Лёгкая футболка для активных тренировок", description: "Футболка из приятного к телу материала для комфортных занятий спортом", price: 1890, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=900", alt: "Спортивная футболка", characteristics: [["Тип","Спортивная футболка"],["Материал","Полиэстер"],["Цвет","Белый"],["Назначение","Тренировки"]] },
  "bottle": { name: "Бутылка для воды", subtitle: "Бутылка для воды на каждый день", description: "Практичная бутылка для спортзала, прогулок и поездок", price: 690, image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=900", alt: "Бутылка для воды", characteristics: [["Тип","Бутылка для воды"],["Объём","750 мл"],["Материал","Пластик"],["Назначение","Спорт"]] },
  "resistance-band": { name: "Набор фитнес-резинок", subtitle: "Компактный набор для тренировок", description: "Резинки помогают разнообразить упражнения и подходят для разных уровней подготовки", price: 990, image: "https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=900", alt: "Фитнес-резинки", characteristics: [["Тип","Набор лент"],["Количество","3 штуки"],["Материал","Эластичный материал"],["Назначение","Фитнес"]] },
  "basketball": { name: "Баскетбольный мяч", subtitle: "Для игры и тренировок", description: "Баскетбольный мяч подходит для любительских игр и отработки навыков", price: 2290, image: "https://images.unsplash.com/photo-1519861531473-9200262188bf?w=900", alt: "Баскетбольный мяч", characteristics: [["Тип","Баскетбольный мяч"],["Размер","7"],["Материал","Композитная резина"],["Назначение","Баскетбол"]] },
  "running-shoes": {name:"Кроссовки для бега Pro",subtitle:"Амортизирующая обувь для пробежек",description:"Беговые кроссовки с комфортной посадкой и амортизирующей подошвой.",price:7490,image:"https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=1000",alt:"Чёрные беговые кроссовки",characteristics:[["Тип","Беговые кроссовки"],["Материал","Текстиль и синтетика"],["Цвет","Чёрный"],["Назначение","Бег"]]},
  "basketball-shoes": {name:"Баскетбольные кроссовки",subtitle:"Обувь для игры на площадке",description:"Высокая фиксация стопы и устойчивость при резких движениях.",price:8990,image:"https://images.unsplash.com/photo-1519861531473-9200262188bf?w=1000",alt:"Баскетбольные кроссовки",characteristics:[["Тип","Баскетбольные кроссовки"],["Материал","Синтетика"],["Цвет","Разноцветный"],["Назначение","Баскетбол"]]},
  "casual-sneakers": {name:"Повседневные кроссовки",subtitle:"Универсальная обувь на каждый день",description:"Комфортные кроссовки для прогулок, учёбы и повседневной активности.",price:5990,image:"https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=1000",alt:"Повседневные кроссовки",characteristics:[["Тип","Повседневные кроссовки"],["Материал","Текстиль"],["Цвет","Белый"],["Назначение","Город"]]},
};

const params = new URLSearchParams(window.location.search);
const productId = params.get("id");
const product = products[productId];

if (!product) {
  window.location.replace("catalog.html");
} else {
const formatPrice = (price) => new Intl.NumberFormat("ru-RU").format(price) + " ₽";

document.title = product.name + " — SPORTZONE";
document.querySelector('meta[name="description"]').content = product.name + " — описание и характеристики товара SPORTZONE.";
document.getElementById("product-name").textContent = product.name;
document.getElementById("product-subtitle").textContent = product.subtitle;
document.getElementById("product-description").textContent = product.description;
document.getElementById("product-price").textContent = formatPrice(product.price);
const isShoes = ["shoes","running-shoes","basketball-shoes","casual-sneakers"].includes(productId);
let selectedSize = "40";
if (isShoes) {
  const sizeBox = document.createElement("label");
  sizeBox.className = "shoe-size-picker";
  sizeBox.innerHTML = 'Размер обуви <select id="shoe-size" required>' + Array.from({length:9},(_,i)=>'<option value="'+(37+i)+'"'+(37+i===40?' selected':'')+'>'+(37+i)+'</option>').join("") + '</select>';
  document.getElementById("product-price").insertAdjacentElement("afterend",sizeBox);
  document.getElementById("shoe-size").addEventListener("change",e=>selectedSize=e.target.value);
}
try { const viewed=JSON.parse(localStorage.getItem("sportzone-recently-viewed")||"[]"); localStorage.setItem("sportzone-recently-viewed",JSON.stringify([productId,...viewed.filter(id=>id!==productId)].slice(0,8))); } catch {}

const image = document.getElementById("product-image");
image.src = product.image;
image.alt = product.alt;

const characteristics = document.getElementById("product-characteristics");
product.characteristics.forEach(([name, value]) => {
  const row = document.createElement("tr");
  const heading = document.createElement("th");
  const cell = document.createElement("td");
  heading.textContent = name;
  cell.textContent = value;
  row.append(heading, cell);
  characteristics.append(row);
});

const addButton = document.getElementById("add-product-to-cart");
if (addButton) {
  addButton.addEventListener("click", () => {
    window.SportzoneCart?.add(productId);
    if (isShoes) { try { const sizes=JSON.parse(localStorage.getItem("sportzone-cart-sizes")||"{}"); sizes[productId]=selectedSize; localStorage.setItem("sportzone-cart-sizes",JSON.stringify(sizes)); } catch {} }
    addButton.textContent = "Добавлено в корзину ✓";
    addButton.classList.add("is-added");
  });
}
}
