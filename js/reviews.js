(() => {
  const KEY = "sportzone-reviews";
  const products = {
    shoes: "Беговые кроссовки",
    equipment: "Набор гантелей",
    clothes: "Коврик для фитнеса",
    backpack: "Спортивный рюкзак",
    fitball: "Фитбол",
    "jump-rope": "Скакалка",
    shirt: "Футболка спортивная",
    bottle: "Бутылка для воды",
    "resistance-band": "Набор фитнес-резинок",
    basketball: "Баскетбольный мяч",
    "running-shoes": "Кроссовки для бега Pro",
    "basketball-shoes": "Баскетбольные кроссовки",
    "casual-sneakers": "Повседневные кроссовки"
  };
  const form = document.getElementById("all-review-form");
  if (!form) return;
  const select = document.getElementById("review-product");
  const list = document.getElementById("all-reviews-list");
  const total = document.getElementById("reviews-total");
  const message = document.getElementById("review-form-message");
  const escape = value => String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
  const read = () => {
    try {
      const value = JSON.parse(localStorage.getItem(KEY) || "{}");
      return value && typeof value === "object" && !Array.isArray(value) ? value : {};
    } catch { return {}; }
  };
  const write = value => {
    try { localStorage.setItem(KEY, JSON.stringify(value)); return true; }
    catch { message.textContent = "Не удалось сохранить отзыв в этом браузере."; return false; }
  };
  Object.entries(products).forEach(([id, name]) => {
    const option = document.createElement("option");
    option.value = id;
    option.textContent = name;
    select.append(option);
  });
  const render = () => {
    const reviews = read();
    const entries = Object.entries(reviews).flatMap(([id, items]) =>
      Array.isArray(items) ? items.filter(item => item && typeof item.comment === "string").map(item => ({...item, product: products[id] || id})) : []
    ).reverse();
    total.textContent = entries.length + (entries.length === 1 ? " отзыв" : entries.length >= 2 && entries.length <= 4 ? " отзыва" : " отзывов");
    list.innerHTML = entries.length ? entries.map(item => {
      const rating = Math.max(1, Math.min(5, Number(item.rating) || 5));
      return '<article class="reviews-page-item"><div class="reviews-page-item__top"><strong>' + escape(item.name || "Покупатель") + '</strong><time>' + escape(item.date || "") + '</time></div><span class="reviews-page-product">' + escape(item.product) + '</span><div class="reviews-page-stars" aria-label="Оценка ' + rating + ' из 5">' + "★".repeat(rating) + "☆".repeat(5-rating) + '</div><p>' + escape(item.comment) + '</p></article>';
    }).join("") : '<div class="reviews-page-empty"><strong>Пока нет отзывов</strong><p>Оставьте первый отзыв о товаре SPORTZONE.</p></div>';
  };
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const id = String(data.get("product"));
    const name = String(data.get("name")).trim();
    const comment = String(data.get("comment")).trim();
    if (name.length < 2 || comment.length < 5) return;
    const reviews = read();
    reviews[id] = Array.isArray(reviews[id]) ? reviews[id] : [];
    reviews[id].push({name, comment, rating: Number(data.get("rating")), date: new Date().toLocaleDateString("ru-RU")});
    if (write(reviews)) {
      form.reset();
      message.textContent = "Спасибо! Ваш отзыв опубликован.";
      render();
    }
  });
  render();
})();
