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
  "gloves": { name: "Перчатки для фитнеса", subtitle: "Комфортный хват во время тренировки", description: "Фитнес-перчатки помогают защитить ладони во время занятий с инвентарём", price: 1290, image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=900", alt: "Перчатки для тренировок", characteristics: [["Тип","Перчатки"],["Материал","Текстиль и синтетическая кожа"],["Цвет","Чёрный"],["Назначение","Силовые тренировки"]] },
  "shaker": { name: "Спортивный шейкер", subtitle: "Удобный шейкер для спортивных напитков", description: "Компактный шейкер удобно брать с собой в зал", price: 790, image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=900", alt: "Спортивный шейкер", characteristics: [["Тип","Шейкер"],["Объём","600 мл"],["Материал","Пищевой пластик"],["Назначение","Спортивные напитки"]] },
  "roller": { name: "Массажный ролик", subtitle: "Восстановление после занятий", description: "Массажный ролик подходит для упражнений на мобильность и расслабления мышц", price: 1490, image: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=900", alt: "Массажный ролик для фитнеса", characteristics: [["Тип","Массажный ролик"],["Материал","Плотная пена"],["Цвет","Тёмный"],["Назначение","Восстановление"]] },
  "basketball": { name: "Баскетбольный мяч", subtitle: "Для игры и тренировок", description: "Баскетбольный мяч подходит для любительских игр и отработки навыков", price: 2290, image: "https://images.unsplash.com/photo-1519861531473-9200262188bf?w=900", alt: "Баскетбольный мяч", characteristics: [["Тип","Баскетбольный мяч"],["Размер","7"],["Материал","Композитная резина"],["Назначение","Баскетбол"]] },
  "shorts": { name: "Шорты спортивные", subtitle: "Свобода движений на тренировке", description: "Спортивные шорты обеспечивают комфорт и свободу движений", price: 1590, image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=900", alt: "Спортивные шорты", characteristics: [["Тип","Спортивные шорты"],["Материал","Полиэстер"],["Цвет","Чёрный"],["Назначение","Бег и фитнес"]] }
};

const params = new URLSearchParams(window.location.search);
const productId = params.get("id") || "shoes";
const product = products[productId] || products.shoes;

const formatPrice = (price) => new Intl.NumberFormat("ru-RU").format(price) + " ₽";

document.title = product.name + " — SPORTZONE";
document.querySelector('meta[name="description"]').content = product.name + " — описание и характеристики товара SPORTZONE.";
document.getElementById("product-name").textContent = product.name;
document.getElementById("product-subtitle").textContent = product.subtitle;
document.getElementById("product-description").textContent = product.description;
document.getElementById("product-price").textContent = formatPrice(product.price);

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
