import { useEffect, useMemo, useState } from "react";
import products from "./products";
import "./App.css";

const CART_KEY = "sportzone-cart-react";
const FAVORITES_KEY = "sportzone-favorites-react";
const RECENT_KEY = "sportzone-recent-react";
const RATINGS_KEY = "sportzone-ratings-react";
const REVIEWS_KEY = "sportzone-reviews-react";
const PROMO_CODES = {
  SPORT10: { type: "percent", value: 10, label: "Скидка 10%" },
  START15: { type: "percent", value: 15, min: 5000, label: "Скидка 15% от 5 000 ₽" },
  FIT500: { type: "fixed", value: 500, min: 3000, label: "Скидка 500 ₽ от 3 000 ₽" }
};
const SALE_DEADLINE = new Date("2027-01-01T00:00:00").getTime();
const MAX_QUANTITY = 99;
const productById = new Map(products.map((product) => [product.id, product]));

function readStorage(key, fallback, validate) {
  try {
    const saved = localStorage.getItem(key);
    if (!saved) return fallback;
    return validate(JSON.parse(saved));
  } catch {
    return fallback;
  }
}

function getCartItemKey(item) {
  return `${item.id}::${item.variant || ""}`;
}

function readCart(value) {
  if (!Array.isArray(value)) return [];
  const quantities = new Map();

  value.forEach((item) => {
    const id = Number(item?.id);
    const quantity = Number(item?.quantity);
    const variant = typeof item?.variant === "string" ? item.variant.slice(0, 40) : "";
    const key = `${id}::${variant}`;
    if (productById.has(id) && Number.isInteger(quantity) && quantity > 0) {
      quantities.set(key, Math.min(MAX_QUANTITY, (quantities.get(key) || 0) + quantity));
    }
  });

  return [...quantities].map(([key, quantity]) => {
    const [id, ...variantParts] = key.split("::");
    const variant = variantParts.join("::");
    return { ...productById.get(Number(id)), ...(variant ? { variant } : {}), quantity };
  });
}

function readIds(value) {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.map(Number).filter((id) => productById.has(id)))];
}

function readRatings(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  return Object.fromEntries(Object.entries(value).flatMap(([key, rating]) => {
    const id = Number(key);
    const total = Number(rating?.total);
    const count = Number(rating?.count);
    const userRating = Number(rating?.userRating);
    if (!productById.has(id) || !Number.isFinite(total) || total < 0 || !Number.isInteger(count) || count < 0 || !Number.isInteger(userRating) || userRating < 0 || userRating > 5) return [];
    return [[id, { total, count, userRating }]];
  }));
}

function readReviews(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  return Object.fromEntries(Object.entries(value).flatMap(([key, entries]) => {
    const id = Number(key);
    if (!productById.has(id) || !Array.isArray(entries)) return [];
    const valid = entries.filter((review) =>
      review &&
      typeof review.name === "string" &&
      typeof review.text === "string" &&
      review.name.trim().length > 0 &&
      review.text.trim().length > 0 &&
      typeof review.date === "string"
    ).slice(0, 100);
    return [[id, valid]];
  }));
}

function formatPrice(price) {
  return `${Number(price || 0).toLocaleString("ru-RU")} ₽`;
}

function formatCountdown(milliseconds) {
  const totalSeconds = Math.max(0, Math.floor(milliseconds / 1000));
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60
  };
}

function SaleCountdown() {
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const remaining = SALE_DEADLINE - now;
  const time = formatCountdown(remaining);

  return (
    <section className={`sale-banner ${remaining <= 0 ? "sale-ended" : ""}`} aria-label="Обратный отсчёт акции">
      <div className="sale-copy">
        <span className="section-kicker">СПЕЦИАЛЬНОЕ ПРЕДЛОЖЕНИЕ</span>
        <h2>{remaining > 0 ? "Зимняя распродажа" : "Акция завершена"}</h2>
        <p>{remaining > 0 ? "Используйте промокоды и получите скидку на заказ. Предложение действует до 1 января." : "Следите за обновлениями — скоро появятся новые предложения."}</p>
      </div>
      {remaining > 0 && <div className="countdown" aria-label={`До окончания акции: ${time.days} дней, ${time.hours} часов, ${time.minutes} минут, ${time.seconds} секунд`}>
        {[[ "дн.", time.days ], [ "час.", time.hours ], [ "мин.", time.minutes ], [ "сек.", time.seconds ]].map(([label, value]) => (
          <div className="countdown-unit" key={label}><strong>{String(value).padStart(2, "0")}</strong><span>{label}</span></div>
        ))}
      </div>}
    </section>
  );
}

function PromoOffers({ onChoosePromo }) {
  const offers = [
    { code: "SPORT10", title: "Скидка 10%", detail: "На весь ассортимент", note: "Без минимальной суммы" },
    { code: "START15", title: "Скидка 15%", detail: "При заказе от 5 000 ₽", note: "Для крупных покупок" },
    { code: "FIT500", title: "Минус 500 ₽", detail: "При заказе от 3 000 ₽", note: "Фиксированная скидка" }
  ];
  return (
    <section className="promo-offers" aria-label="Промокоды SPORTZONE">
      <div className="section-heading"><div><span className="section-kicker">ВЫГОДНЫЕ ПОКУПКИ</span><h2>Акции и промокоды</h2></div><span className="products-count">3 предложения</span></div>
      <div className="promo-offers-grid">
        {offers.map((offer) => (
          <article className="promo-offer-card" key={offer.code}>
            <span className="promo-offer-label">ПРОМОКОД</span>
            <strong className="promo-offer-value">{offer.title}</strong>
            <span className="promo-offer-detail">{offer.detail}</span>
            <span className="promo-offer-note">{offer.note}</span>
            <button type="button" className="promo-offer-code" onClick={() => onChoosePromo(offer.code)}>{offer.code} <span>Выбрать код →</span></button>
          </article>
        ))}
      </div>
      <p className="promo-offers-footnote">Выберите предложение — код автоматически появится в поле промокода в корзине. Скидки не суммируются.</p>
    </section>
  );
}

function ProductRating({ rating, onRate, productName }) {
  const average = rating.count ? rating.total / rating.count : 0;
  return (
    <div className="product-rating" aria-label={rating.count ? `Рейтинг ${average.toFixed(1)} из 5, оценок: ${rating.count}` : "Пока нет оценок"}>
      <div className="rating-stars" role="group" aria-label={`Оцените товар «${productName}»`}>
        {[1, 2, 3, 4, 5].map((star) => (
          <button key={star} type="button" className={`rating-star ${star <= (rating.userRating || Math.round(average)) ? "selected" : ""}`} onClick={() => onRate(star)} aria-label={`${star} из 5`} aria-pressed={rating.userRating === star}>★</button>
        ))}
      </div>
      <span className="rating-value">{rating.count ? `${average.toFixed(1)} · ${rating.count} оцен.` : "Нет оценок"}</span>
      {rating.userRating > 0 && <span className="your-rating">Ваша оценка: {rating.userRating}</span>}
    </div>
  );
}

function ProductCard({ product, onAdd, isFavorite, onToggleFavorite, onDetails, rating, onRate, reviewCount }) {
  return (
    <article className="react-product-card">
      <button
        type="button"
        className={`favorite-toggle ${isFavorite ? "active" : ""}`}
        onClick={() => onToggleFavorite(product.id)}
        aria-label={isFavorite ? `Убрать «${product.name}» из избранного` : `Добавить «${product.name}» в избранное`}
        aria-pressed={isFavorite}
        title={isFavorite ? "Убрать из избранного" : "Добавить в избранное"}
      >
        {isFavorite ? "♥" : "♡"}
      </button>
      <button type="button" className="product-image-button" onClick={() => onDetails(product)} aria-label={`Подробнее о товаре «${product.name}»`}>
        <img src={product.image} alt={product.name} loading="lazy" />
      </button>
      <div className="react-product-info">
        <span className="product-category">{product.category}</span>
        <h3>{product.name}</h3>
        <ProductRating rating={rating} onRate={(value) => onRate(product.id, value)} productName={product.name} />
        <button type="button" className="review-count-link" onClick={() => onDetails(product)}>Отзывы: {reviewCount}</button>
        <p className="product-price">{formatPrice(product.price)}</p>
        <button type="button" className="primary-button" onClick={() => onAdd(product)}>В корзину</button>
        <button type="button" className="details-button" onClick={() => onDetails(product)}>Подробнее</button>
      </div>
    </article>
  );
}

function ProductReviews({ reviews, onAddReview }) {
  const [name, setName] = useState("");
  const [reviewText, setReviewText] = useState("");
  const [message, setMessage] = useState("");

  const submitReview = (event) => {
    event.preventDefault();
    const cleanName = name.trim();
    const cleanText = reviewText.trim();
    if (cleanName.length < 2 || cleanText.length < 5) {
      setMessage("Укажите имя и напишите отзыв длиной не менее 5 символов.");
      return;
    }
    onAddReview({ name: cleanName, text: cleanText, date: new Date().toLocaleDateString("ru-RU") });
    setName("");
    setReviewText("");
    setMessage("Спасибо! Ваш отзыв добавлен.");
  };

  return (
    <section className="reviews-section" aria-label="Отзывы о товаре">
      <div className="reviews-heading"><h3>Отзывы покупателей</h3><span>{reviews.length}</span></div>
      {reviews.length ? <div className="reviews-list">{[...reviews].reverse().map((review, index) => (
        <article className="review-item" key={review.id || `${review.date}-${review.name}-${index}`}>
          <div className="review-meta"><strong>{review.name}</strong><time>{review.date}</time></div>
          <p>{review.text}</p>
        </article>
      ))}</div> : <p className="reviews-empty">Пока нет отзывов. Будьте первым, кто поделится впечатлением!</p>}
      <form className="review-form" onSubmit={submitReview}>
        <h4>Оставить отзыв</h4>
        <label>Ваше имя<input value={name} onChange={(event) => setName(event.target.value)} placeholder="Как к вам обращаться" minLength={2} maxLength={50} required /></label>
        <label>Ваш отзыв<textarea value={reviewText} onChange={(event) => setReviewText(event.target.value)} placeholder="Расскажите о товаре..." rows={4} minLength={5} maxLength={600} required /></label>
        {message && <p className="review-form-message" role="status">{message}</p>}
        <button type="submit" className="primary-button">Опубликовать отзыв</button>
      </form>
    </section>
  );
}

function ReviewsHub({ products, reviews, onAddReview }) {
  const [productId, setProductId] = useState(String(products[0]?.id ?? ""));
  const [name, setName] = useState("");
  const [reviewText, setReviewText] = useState("");
  const [reviewRating, setReviewRating] = useState("5");
  const [message, setMessage] = useState("");

  const allReviews = products.flatMap((product) =>
    (reviews[product.id] || []).map((review) => ({ ...review, productName: product.name, productId: product.id }))
  ).sort((a, b) => (b.id || 0) - (a.id || 0));

  const submitReview = (event) => {
    event.preventDefault();
    const cleanName = name.trim();
    const cleanText = reviewText.trim();
    if (cleanName.length < 2 || cleanText.length < 5 || !productId) {
      setMessage("Заполните все поля. Отзыв должен содержать не менее 5 символов.");
      return;
    }
    onAddReview(Number(productId), {
      name: cleanName,
      text: cleanText,
      rating: Number(reviewRating),
      date: new Date().toLocaleDateString("ru-RU")
    });
    setName("");
    setReviewText("");
    setReviewRating("5");
    setMessage("Спасибо! Ваш отзыв опубликован.");
  };

  return (
    <section className="reviews-hub" id="reviews">
      <div className="section-heading">
        <div><span className="section-kicker">МНЕНИЕ ПОКУПАТЕЛЕЙ</span><h2>Отзывы покупателей</h2></div>
        <span className="products-count">{allReviews.length} отзывов</span>
      </div>
      <div className="reviews-hub-layout">
        <form className="review-form reviews-hub-form" onSubmit={submitReview}>
          <h3>Оставить отзыв</h3>
          <label>Товар
            <select value={productId} onChange={(event) => setProductId(event.target.value)} required>
              {products.map((product) => <option key={product.id} value={product.id}>{product.name}</option>)}
            </select>
          </label>
          <label>Ваша оценка
            <select value={reviewRating} onChange={(event) => setReviewRating(event.target.value)}>
              <option value="5">★★★★★ — Отлично</option>
              <option value="4">★★★★☆ — Хорошо</option>
              <option value="3">★★★☆☆ — Нормально</option>
              <option value="2">★★☆☆☆ — Плохо</option>
              <option value="1">★☆☆☆☆ — Очень плохо</option>
            </select>
          </label>
          <label>Ваше имя
            <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Как к вам обращаться" minLength={2} maxLength={50} required />
          </label>
          <label>Ваш отзыв
            <textarea value={reviewText} onChange={(event) => setReviewText(event.target.value)} placeholder="Расскажите о товаре..." rows={5} minLength={5} maxLength={600} required />
          </label>
          {message && <p className="review-form-message" role="status">{message}</p>}
          <button type="submit" className="primary-button">Опубликовать отзыв</button>
        </form>
        <div className="reviews-hub-list" aria-live="polite">
          {allReviews.length ? allReviews.map((review, index) => (
            <article className="review-item review-hub-item" key={review.id || `${review.productId}-${review.date}-${index}`}>
              <div className="review-meta"><strong>{review.name}</strong><time>{review.date}</time></div>
              <span className="review-product-name">{review.productName}</span>
              {review.rating > 0 && <div className="review-stars" aria-label={`Оценка: ${review.rating} из 5`}>{"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}</div>}
              <p>{review.text}</p>
            </article>
          )) : <div className="empty-state"><strong>Пока нет отзывов</strong><p>Оставьте первый отзыв о товаре SPORTZONE.</p></div>}
        </div>
      </div>
    </section>
  );
}

function SizeCalculator() {
  const [footLength, setFootLength] = useState("26");
  const length = Number(footLength);
  const isValid = footLength !== "" && Number.isFinite(length) && length >= 18 && length <= 33;
  const euSize = isValid ? Math.round((length + 1.5) * 1.5) : null;

  return (
    <section className="size-calculator" aria-label="Калькулятор размера обуви">
      <div className="size-calculator-copy">
        <span className="section-kicker">ПОДБОР РАЗМЕРА</span>
        <h3>Калькулятор размера обуви</h3>
        <p>Измерьте стопу от пятки до кончика самого длинного пальца и укажите длину в сантиметрах. Мы подскажем примерный европейский размер.</p>
      </div>
      <div className="size-calculator-controls">
        <label htmlFor="foot-length">Длина стопы, см</label>
        <input id="foot-length" type="number" min="18" max="33" step="0.1" value={footLength} onChange={(event) => setFootLength(event.target.value)} placeholder="Например, 26" />
        {isValid ? (
          <div className="size-result" aria-live="polite">
            <span>Рекомендуемый размер EU</span>
            <strong>{euSize}</strong>
          </div>
        ) : (
          <p className="size-error" role="status">Введите длину стопы от 18 до 33 см.</p>
        )}
      </div>
      <p className="size-calculator-note">Результат ориентировочный: посадка зависит от модели и производителя. Для точного выбора сверяйтесь с таблицей размеров конкретного бренда.</p>
    </section>
  );
}

function GearBuilder({ products, onAddBundle }) {
  const shoes = products.filter((product) => product.category === "Обувь");
  const shirts = products.filter((product) => product.category === "Одежда");
  const [shoeId, setShoeId] = useState(String(shoes[0]?.id ?? ""));
  const [shirtId, setShirtId] = useState(String(shirts[0]?.id ?? ""));
  const [shoeSize, setShoeSize] = useState("42");
  const [shirtSize, setShirtSize] = useState("M");

  const selectedShoe = shoes.find((product) => product.id === Number(shoeId));
  const selectedShirt = shirts.find((product) => product.id === Number(shirtId));

  return (
    <section className="gear-builder" aria-label="Конструктор спортивной экипировки">
      <div className="gear-builder-heading">
        <span className="section-kicker">СОБЕРИ СВОЙ КОМПЛЕКТ</span>
        <h3>Конструктор экипировки</h3>
        <p>Выберите обувь и футболку, укажите размеры — мы добавим весь комплект в корзину.</p>
      </div>
      <div className="gear-builder-grid">
        <div className="gear-choice">
          <span className="gear-choice-number">01</span>
          <div>
            <h4>Обувь</h4>
            <label>Модель
              <select value={shoeId} onChange={(event) => setShoeId(event.target.value)}>
                {shoes.map((product) => <option key={product.id} value={product.id}>{product.name} — {formatPrice(product.price)}</option>)}
              </select>
            </label>
            <label>Размер EU
              <select value={shoeSize} onChange={(event) => setShoeSize(event.target.value)}>
                {[36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46].map((size) => <option key={size} value={size}>{size}</option>)}
              </select>
            </label>
          </div>
        </div>
        <div className="gear-choice">
          <span className="gear-choice-number">02</span>
          <div>
            <h4>Футболка</h4>
            <label>Модель
              <select value={shirtId} onChange={(event) => setShirtId(event.target.value)}>
                {shirts.map((product) => <option key={product.id} value={product.id}>{product.name} — {formatPrice(product.price)}</option>)}
              </select>
            </label>
            <label>Размер одежды
              <select value={shirtSize} onChange={(event) => setShirtSize(event.target.value)}>
                {["XS", "S", "M", "L", "XL", "XXL"].map((size) => <option key={size} value={size}>{size}</option>)}
              </select>
            </label>
          </div>
        </div>
      </div>
      <div className="gear-builder-bottom">
        <div className="gear-builder-total">
          <span>Стоимость комплекта</span>
          <strong>{formatPrice((selectedShoe?.price || 0) + (selectedShirt?.price || 0))}</strong>
        </div>
        <button type="button" className="primary-button" disabled={!selectedShoe || !selectedShirt} onClick={() => onAddBundle([
          { product: selectedShoe, variant: `Размер EU ${shoeSize}` },
          { product: selectedShirt, variant: `Размер ${shirtSize}` }
        ])}>Добавить комплект и перейти к заказу</button>
      </div>
      <p className="gear-builder-note">Размеры сохранятся в корзине вместе с выбранными товарами. Перед подтверждением заказа можно изменить количество или удалить позицию.</p>
    </section>
  );
}

function App() {
  const [cart, setCart] = useState(() => readStorage(CART_KEY, [], readCart));
  const [favorites, setFavorites] = useState(() => readStorage(FAVORITES_KEY, [], readIds));
  const [recentIds, setRecentIds] = useState(() => readStorage(RECENT_KEY, [], readIds));
  const [ratings, setRatings] = useState(() => readStorage(RATINGS_KEY, {}, readRatings));
  const [reviews, setReviews] = useState(() => readStorage(REVIEWS_KEY, {}, readReviews));
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Все категории");
  const [sorting, setSorting] = useState("default");
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [toast, setToast] = useState("");
  const [orderSuccess, setOrderSuccess] = useState("");
  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState("");
  const [promoMessage, setPromoMessage] = useState("");

  useEffect(() => {
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch { setToast("Не удалось сохранить корзину в этом браузере."); }
  }, [cart]);

  useEffect(() => {
    try { localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites)); } catch { setToast("Не удалось сохранить избранное в этом браузере."); }
  }, [favorites]);

  useEffect(() => {
    try { localStorage.setItem(RECENT_KEY, JSON.stringify(recentIds)); } catch { setToast("Не удалось сохранить историю просмотров."); }
  }, [recentIds]);

  useEffect(() => {
    try { localStorage.setItem(RATINGS_KEY, JSON.stringify(ratings)); } catch { setToast("Не удалось сохранить оценки товаров."); }
  }, [ratings]);

  useEffect(() => {
    try { localStorage.setItem(REVIEWS_KEY, JSON.stringify(reviews)); } catch { setToast("Не удалось сохранить отзывы."); }
  }, [reviews]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(""), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (!selectedProduct) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setSelectedProduct(null);
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.classList.add("modal-open");
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.classList.remove("modal-open");
    };
  }, [selectedProduct]);

  useEffect(() => {
    if (!selectedProduct) return;
    setRecentIds((current) => [selectedProduct.id, ...current.filter((id) => id !== selectedProduct.id)].slice(0, 6));
  }, [selectedProduct]);

  const categories = useMemo(() => ["Все категории", ...new Set(products.map((product) => product.category))], []);

  const filteredProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLocaleLowerCase("ru");
    let result = products.filter((product) => {
      const searchable = `${product.name} ${product.category} ${product.description}`.toLocaleLowerCase("ru");
      return (!normalizedSearch || searchable.includes(normalizedSearch))
        && (category === "Все категории" || product.category === category)
        && (!favoritesOnly || favorites.includes(product.id));
    });

    if (sorting === "price-asc") result = [...result].sort((a, b) => a.price - b.price);
    if (sorting === "price-desc") result = [...result].sort((a, b) => b.price - a.price);
    if (sorting === "name-asc") result = [...result].sort((a, b) => a.name.localeCompare(b.name, "ru"));
    if (sorting === "name-desc") result = [...result].sort((a, b) => b.name.localeCompare(a.name, "ru"));
    return result;
  }, [search, category, sorting, favoritesOnly, favorites]);

  const favoriteProducts = products.filter((product) => favorites.includes(product.id));
  const recentProducts = recentIds.map((id) => productById.get(id)).filter(Boolean);
  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const activePromo = appliedPromo ? PROMO_CODES[appliedPromo] : null;
  const promoEligible = Boolean(activePromo && totalPrice >= (activePromo.min || 0));
  const discount = promoEligible
    ? activePromo.type === "percent" ? Math.round(totalPrice * activePromo.value / 100) : activePromo.value
    : 0;
  const finalPrice = Math.max(0, totalPrice - discount);

  const addToCart = (product, variant = "") => {
    const key = getCartItemKey({ id: product.id, variant });
    const existing = cart.find((item) => getCartItemKey(item) === key);
    if (existing && existing.quantity >= MAX_QUANTITY) {
      setToast(`Максимальное количество — ${MAX_QUANTITY} шт.`);
      return;
    }
    setOrderSuccess("");
    setToast(`«${product.name}» добавлен в корзину`);
    setCart((current) => {
      const currentItem = current.find((item) => getCartItemKey(item) === key);
      return currentItem
        ? current.map((item) => getCartItemKey(item) === key ? { ...item, quantity: Math.min(MAX_QUANTITY, item.quantity + 1) } : item)
        : [...current, { ...product, ...(variant ? { variant } : {}), quantity: 1 }];
    });
  };

  const addBundleToCart = (items) => {
    setOrderSuccess("");
    setCart((current) => {
      const next = [...current];
      items.forEach(({ product, variant }) => {
        const key = getCartItemKey({ id: product.id, variant });
        const index = next.findIndex((item) => getCartItemKey(item) === key);
        if (index >= 0) {
          next[index] = { ...next[index], quantity: Math.min(MAX_QUANTITY, next[index].quantity + 1) };
        } else {
          next.push({ ...product, variant, quantity: 1 });
        }
      });
      return next;
    });
    setToast("Комплект добавлен в корзину");
    window.setTimeout(() => {
      document.getElementById("cart")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  };

  const changeQuantity = (key, delta) => {
    setOrderSuccess("");
    setCart((current) => current
      .map((item) => getCartItemKey(item) === key ? { ...item, quantity: Math.max(0, Math.min(MAX_QUANTITY, item.quantity + delta)) } : item)
      .filter((item) => item.quantity > 0));
  };

  const removeFromCart = (key) => {
    const nextCart = cart.filter((item) => getCartItemKey(item) !== key);
    setOrderSuccess("");
    setCart(nextCart);
    if (!nextCart.length) {
      setAppliedPromo("");
      setPromoInput("");
      setPromoMessage("");
    }
    setToast("Товар удалён из корзины");
  };

  const choosePromo = (code) => {
    setPromoInput(code);
    setPromoMessage("Промокод выбран. Нажмите «Применить» в корзине.");
    document.getElementById("cart")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const applyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    const promo = PROMO_CODES[code];
    if (!code) {
      setPromoMessage("Введите промокод.");
      return;
    }
    if (!promo) {
      setAppliedPromo("");
      setPromoMessage("Такого промокода нет. Проверьте написание.");
      return;
    }
    if (totalPrice < (promo.min || 0)) {
      setPromoMessage(`Для промокода ${code} сумма заказа должна быть не менее ${formatPrice(promo.min)}.`);
      return;
    }
    setAppliedPromo(code);
    setPromoInput(code);
    setPromoMessage(`Промокод ${code} применён: ${promo.label.toLowerCase()}.`);
    setToast("Промокод успешно применён");
  };

  const removePromo = () => {
    setAppliedPromo("");
    setPromoInput("");
    setPromoMessage("Промокод отменён.");
  };

  const clearCart = () => {
    if (!cart.length) return;
    setCart([]);
    setAppliedPromo("");
    setPromoInput("");
    setPromoMessage("");
    setOrderSuccess("");
    setToast("Корзина очищена");
  };

  const rateProduct = (id, value) => {
    setRatings((current) => {
      const previous = current[id] || { total: 0, count: 0, userRating: 0 };
      if (previous.userRating === value) return current;
      const total = previous.total - previous.userRating + value;
      const count = previous.userRating ? previous.count : previous.count + 1;
      return { ...current, [id]: { total, count, userRating: value } };
    });
    setToast("Ваша оценка сохранена");
  };

  const getRating = (id) => ratings[id] || { total: 0, count: 0, userRating: 0 };

  const addReview = (productId, review) => {
    setReviews((current) => ({
      ...current,
      [productId]: [...(current[productId] || []), { ...review, id: Date.now() }]
    }));
    setToast("Отзыв опубликован");
  };

  const getReviews = (id) => reviews[id] || [];

  const toggleFavorite = (id) => {
    const wasFavorite = favorites.includes(id);
    setFavorites((current) => wasFavorite ? current.filter((itemId) => itemId !== id) : [...current, id]);
    setToast(wasFavorite ? "Удалено из избранного" : "Добавлено в избранное");
  };

  const resetFilters = () => {
    setSearch("");
    setCategory("Все категории");
    setSorting("default");
    setFavoritesOnly(false);
  };

  const handleCheckout = (event) => {
    event.preventDefault();
    if (!cart.length) return;
    const formData = new FormData(event.currentTarget);
    const customerName = String(formData.get("customerName") || "").trim();
    setOrderSuccess(`Спасибо, ${customerName}! Заказ на сумму ${formatPrice(finalPrice)} успешно оформлен${discount ? ` (скидка ${formatPrice(discount)} по промокоду ${appliedPromo})` : ""}. Это демонстрационный заказ — оплата не производится.`);
    setCart([]);
    setAppliedPromo("");
    setPromoInput("");
    setPromoMessage("");
    event.currentTarget.reset();
    setToast("Заказ успешно оформлен");
  };

  return (
    <div className="app">
      <header className="app-header">
        <a href="#" className="app-logo" aria-label="SPORTZONE — на главную">SPORT<span>ZONE</span></a>
        <nav className="header-summary" aria-label="Сводка магазина">
          <a href="#cart">Корзина <strong>{totalQuantity}</strong></a>
          <a href="#favorites">Избранное <strong>{favorites.length}</strong></a>
          <a className="header-reviews-tab" href="#reviews">Отзывы <strong>{Object.values(reviews).reduce((sum, list) => sum + list.length, 0)}</strong></a>
        </nav>
      </header>

      <main className="app-main">
        <section className="welcome">
          <span className="welcome-label">SPORTZONE STORE</span>
          <h1>Спорт начинается с правильного выбора</h1>
          <p>Подбирайте экипировку для тренировок, сохраняйте понравившиеся товары и оформляйте заказ в несколько шагов.</p>
          <a className="welcome-link" href="#catalog">Перейти к каталогу <span aria-hidden="true">↓</span></a>
        </section>

        <SaleCountdown />
        <PromoOffers onChoosePromo={choosePromo} />

        <section className="react-catalog" id="catalog">
          <div className="section-heading">
            <div><span className="section-kicker">ВЫБИРАЙ СВОЁ</span><h2>Каталог товаров</h2></div>
            <span className="products-count">Найдено: {filteredProducts.length}</span>
          </div>
          <div className="catalog-controls">
            <label className="search-control"><span className="sr-only">Поиск товаров</span><input type="search" placeholder="Поиск по названию, категории или описанию..." value={search} onChange={(event) => setSearch(event.target.value)} /></label>
            <label><span className="sr-only">Категория</span><select value={category} onChange={(event) => setCategory(event.target.value)}>{categories.map((item) => <option key={item} value={item}>{item}</option>)}</select></label>
            <label><span className="sr-only">Сортировка</span><select value={sorting} onChange={(event) => setSorting(event.target.value)}><option value="default">Сначала популярные</option><option value="price-asc">Сначала дешевле</option><option value="price-desc">Сначала дороже</option><option value="name-asc">По названию: А—Я</option><option value="name-desc">По названию: Я—А</option></select></label>
          </div>
          <SizeCalculator />
          <GearBuilder products={products} onAddBundle={addBundleToCart} />
          <div className="catalog-extra-controls">
            <label className="favorites-filter"><input type="checkbox" checked={favoritesOnly} onChange={(event) => setFavoritesOnly(event.target.checked)} /> Только избранное</label>
            <button type="button" className="text-button" onClick={resetFilters}>Сбросить фильтры</button>
          </div>
          {filteredProducts.length ? <div className="react-products">{filteredProducts.map((product) => <ProductCard key={product.id} product={product} onAdd={addToCart} isFavorite={favorites.includes(product.id)} onToggleFavorite={toggleFavorite} onDetails={setSelectedProduct} rating={getRating(product.id)} onRate={rateProduct} reviewCount={getReviews(product.id).length} />)}</div> : <div className="empty-state"><strong>Ничего не найдено</strong><p>Измените поисковый запрос или сбросьте фильтры.</p><button type="button" className="secondary-button" onClick={resetFilters}>Сбросить фильтры</button></div>}
        </section>

        <ReviewsHub products={products} reviews={reviews} onAddReview={addReview} />

        <section className="favorites-section" id="favorites">
          <div className="section-heading"><div><span className="section-kicker">СОХРАНЁННОЕ</span><h2>Избранное</h2></div><span className="products-count">{favoriteProducts.length} товаров</span></div>
          {favoriteProducts.length ? <div className="react-products">{favoriteProducts.map((product) => <ProductCard key={product.id} product={product} onAdd={addToCart} isFavorite onToggleFavorite={toggleFavorite} onDetails={setSelectedProduct} rating={getRating(product.id)} onRate={rateProduct} reviewCount={getReviews(product.id).length} />)}</div> : <p className="empty-state">Здесь появятся товары, отмеченные сердечком.</p>}
        </section>

        {recentProducts.length > 0 && <section className="recent-section"><div className="section-heading"><div><span className="section-kicker">ВЫ УЖЕ СМОТРЕЛИ</span><h2>Недавно просмотренные</h2></div></div><div className="recent-list">{recentProducts.map((product) => <button type="button" className="recent-item" key={product.id} onClick={() => setSelectedProduct(product)}><img src={product.image} alt="" loading="lazy" /><span>{product.name}</span><strong>{formatPrice(product.price)}</strong></button>)}</div></section>}

        <section className="cart-section" id="cart">
          <div className="section-heading"><div><span className="section-kicker">ВАШ ВЫБОР</span><h2>Корзина</h2></div><span className="products-count">{totalQuantity} шт.</span></div>
          {!cart.length ? <p className="empty-state">Корзина пока пуста. Добавьте товары из каталога.</p> : <div className="cart-list">{cart.map((item) => <div className="cart-item" key={getCartItemKey(item)}><img src={item.image} alt="" loading="lazy" /><div className="cart-item-info"><h3>{item.name}</h3>{item.variant && <p className="cart-item-variant">{item.variant}</p>}<p>{formatPrice(item.price)} за штуку</p><strong>{formatPrice(item.price * item.quantity)}</strong></div><div className="cart-item-controls"><button type="button" onClick={() => changeQuantity(getCartItemKey(item), -1)} aria-label={`Уменьшить количество: ${item.name}`}>−</button><output aria-label="Количество">{item.quantity}</output><button type="button" onClick={() => changeQuantity(getCartItemKey(item), 1)} disabled={item.quantity >= MAX_QUANTITY} aria-label={`Увеличить количество: ${item.name}`}>+</button><button type="button" className="cart-remove" onClick={() => removeFromCart(getCartItemKey(item))}>Удалить</button></div></div>)}</div>}
          <div className="promo-box">
            <label htmlFor="promo-code">Промокод</label>
            <div className="promo-controls">
              <input id="promo-code" type="text" value={promoInput} onChange={(event) => setPromoInput(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter") { event.preventDefault(); applyPromo(); } }} placeholder="Введите промокод" maxLength={20} disabled={!cart.length || Boolean(appliedPromo)} />
              {appliedPromo ? <button type="button" className="promo-apply promo-remove" onClick={removePromo}>Убрать</button> : <button type="button" className="promo-apply" onClick={applyPromo} disabled={!cart.length}>Применить</button>}
            </div>
            <p className="promo-hint">Доступные коды: <strong>SPORT10</strong> — 10%; <strong>START15</strong> — 15% от 5 000 ₽; <strong>FIT500</strong> — 500 ₽ от 3 000 ₽.</p>
            {promoMessage && <p className={`promo-message ${appliedPromo && promoEligible ? "promo-success" : ""}`} role="status">{promoMessage}</p>}
          </div>
          {discount > 0 && <div className="discount-row"><span>Скидка ({appliedPromo})</span><strong>−{formatPrice(discount)}</strong></div>}
          <div className="cart-price-breakdown"><div><span>Товары ({totalQuantity} шт.)</span><strong>{formatPrice(totalPrice)}</strong></div>{discount > 0 && <div className="discount-row"><span>Скидка по промокоду {appliedPromo}</span><strong>−{formatPrice(discount)}</strong></div>}<div className="cart-total"><span>Итого к оплате</span><strong>{formatPrice(finalPrice)}</strong></div></div>
          <button type="button" className="cart-clear" onClick={clearCart} disabled={!cart.length}>Очистить корзину</button>
        </section>

        <section className="checkout-section" id="checkout">
          <div className="section-heading"><div><span className="section-kicker">ПОСЛЕДНИЙ ШАГ</span><h2>Оформление заказа</h2></div></div>
          {orderSuccess && <div className="order-success" role="status">{orderSuccess}</div>}
          {!cart.length ? <p className="empty-state">Добавьте товары в корзину, чтобы перейти к оформлению.</p> : <form className="checkout-form" onSubmit={handleCheckout}>
            <label>ФИО<input type="text" name="customerName" placeholder="Иванов Иван Иванович" autoComplete="name" minLength="3" maxLength="80" required /></label>
            <label>Телефон<input type="tel" name="phone" placeholder="+7 900 000-00-00" autoComplete="tel" pattern="[+]?[0-9\s()-]{10,}" title="Введите телефон: не менее 10 цифр" required /></label>
            <label>Электронная почта<input type="email" name="email" placeholder="example@mail.ru" autoComplete="email" maxLength="120" required /></label>
            <label>Адрес доставки<textarea name="address" placeholder="Город, улица, дом, квартира" autoComplete="street-address" rows="3" minLength="5" maxLength="250" required /></label>
            <div className="checkout-total"><span>К оплате{discount > 0 ? ` (скидка ${formatPrice(discount)})` : ""}</span><strong>{formatPrice(finalPrice)}</strong></div>
            <p className="demo-note">Демонстрационное оформление: реальные платежи и доставка не выполняются.</p>
            <button type="submit" className="checkout-button">Подтвердить заказ</button>
          </form>}
        </section>
      </main>

      {selectedProduct && <div className="modal-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedProduct(null); }}>
        <div className="product-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
          <button type="button" className="modal-close" onClick={() => setSelectedProduct(null)} aria-label="Закрыть окно">×</button>
          <img src={selectedProduct.image} alt={selectedProduct.name} />
          <div className="modal-info"><span className="product-category">{selectedProduct.category}</span><h2 id="modal-title">{selectedProduct.name}</h2><ProductRating rating={getRating(selectedProduct.id)} onRate={(value) => rateProduct(selectedProduct.id, value)} productName={selectedProduct.name} /><p>{selectedProduct.description}</p><h3>Характеристики</h3><ul>{selectedProduct.features.map((feature) => <li key={feature}>{feature}</li>)}</ul><strong className="modal-price">{formatPrice(selectedProduct.price)}</strong><button type="button" className="primary-button" onClick={() => { addToCart(selectedProduct); setSelectedProduct(null); }}>Добавить в корзину</button><ProductReviews reviews={getReviews(selectedProduct.id)} onAddReview={(review) => addReview(selectedProduct.id, review)} /></div>
        </div>
      </div>}

      {toast && <div className="toast" role="status" aria-live="polite"><span className="toast-icon" aria-hidden="true">✓</span><span>{toast}</span><button type="button" className="toast-close" onClick={() => setToast("")} aria-label="Закрыть уведомление">×</button></div>}
      <footer className="app-footer"><strong>SPORTZONE</strong><span>Магазин спортивных товаров</span></footer>
    </div>
  );
}

export default App;
