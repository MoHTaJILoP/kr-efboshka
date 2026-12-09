import { useEffect, useMemo, useState } from "react";
import products from "./products";
import "./App.css";

const CART_KEY = "sportzone-cart-react";
const FAVORITES_KEY = "sportzone-favorites-react";

function readStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

function formatPrice(price) {
  return `${price.toLocaleString("ru-RU")} ₽`;
}

function ProductCard({
  product,
  onAdd,
  isFavorite,
  onToggleFavorite,
  onDetails
}) {
  return (
    <article className="react-product-card">
      <button
        type="button"
        className={`favorite-toggle ${isFavorite ? "active" : ""}`}
        onClick={() => onToggleFavorite(product.id)}
        aria-label={isFavorite ? "Убрать из избранного" : "Добавить в избранное"}
        title={isFavorite ? "Убрать из избранного" : "Добавить в избранное"}
      >
        {isFavorite ? "♥" : "♡"}
      </button>

      <img src={product.image} alt={product.name} />

      <div className="react-product-info">
        <span>{product.category}</span>
        <h3>{product.name}</h3>
        <p>{formatPrice(product.price)}</p>

        <button type="button" onClick={() => onAdd(product)}>
          Добавить в корзину
        </button>

        <button
          type="button"
          className="details-button"
          onClick={() => onDetails(product)}
        >
          Подробнее
        </button>
      </div>
    </article>
  );
}

function App() {
  const [cart, setCart] = useState(() => readStorage(CART_KEY, []));
  const [favorites, setFavorites] = useState(() =>
    readStorage(FAVORITES_KEY, [])
  );

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Все категории");
  const [sorting, setSorting] = useState("default");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [orderSuccess, setOrderSuccess] = useState("");

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const categories = [
    "Все категории",
    ...new Set(products.map((product) => product.category))
  ];

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "Все категории" || product.category === category;

      return matchesSearch && matchesCategory;
    });

    if (sorting === "price-asc") {
      result = [...result].sort((a, b) => a.price - b.price);
    }

    if (sorting === "price-desc") {
      result = [...result].sort((a, b) => b.price - a.price);
    }

    if (sorting === "name-asc") {
      result = [...result].sort((a, b) =>
        a.name.localeCompare(b.name, "ru")
      );
    }

    return result;
  }, [search, category, sorting]);

  const favoriteProducts = products.filter((product) =>
    favorites.includes(product.id)
  );

  const totalQuantity = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const addToCart = (product) => {
    setOrderSuccess("");

    setCart((currentCart) => {
      const existing = currentCart.find((item) => item.id === product.id);

      if (existing) {
        return currentCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...currentCart, { ...product, quantity: 1 }];
    });
  };

  const increaseQuantity = (id) => {
    setOrderSuccess("");

    setCart((currentCart) =>
      currentCart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQuantity = (id) => {
    setOrderSuccess("");

    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id) => {
    setOrderSuccess("");
    setCart((currentCart) =>
      currentCart.filter((item) => item.id !== id)
    );
  };

  const clearCart = () => {
    setOrderSuccess("");
    setCart([]);
  };

  const toggleFavorite = (id) => {
    setFavorites((currentFavorites) =>
      currentFavorites.includes(id)
        ? currentFavorites.filter((itemId) => itemId !== id)
        : [...currentFavorites, id]
    );
  };

  const handleCheckout = (event) => {
    event.preventDefault();

    if (cart.length === 0) {
      return;
    }

    const formData = new FormData(event.currentTarget);
    const customerName = formData.get("customerName");

    setOrderSuccess(
      `Спасибо, ${customerName}! Ваш заказ оформлен. Сумма заказа: ${formatPrice(totalPrice)}.`
    );

    setCart([]);
    event.currentTarget.reset();
  };

  return (
    <div className="app">
      <header className="app-header">
        <a href="#" className="app-logo">SPORTZONE</a>

        <div className="app-label">
          Корзина: {totalQuantity} | Избранное: {favorites.length}
        </div>
      </header>

      <main className="app-main">
        <section className="welcome">
          <span className="welcome-label">SPORTZONE STORE</span>
          <h1>Спорт начинается с правильного выбора</h1>
          <p>
            Выбирайте спортивные товары, добавляйте их в корзину
            и сохраняйте понравившиеся товары в избранном.
          </p>
        </section>

        <section className="react-catalog">
          <h2>Каталог товаров</h2>

          <div className="catalog-controls">
            <input
              type="search"
              placeholder="Поиск товаров..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <select
              value={sorting}
              onChange={(event) => setSorting(event.target.value)}
            >
              <option value="default">Без сортировки</option>
              <option value="price-asc">Сначала дешевле</option>
              <option value="price-desc">Сначала дороже</option>
              <option value="name-asc">По названию</option>
            </select>
          </div>

          <p className="products-count">
            Найдено товаров: {filteredProducts.length}
          </p>

          {filteredProducts.length === 0 ? (
            <p className="cart-empty">
              По вашему запросу товары не найдены.
            </p>
          ) : (
            <div className="react-products">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAdd={addToCart}
                  isFavorite={favorites.includes(product.id)}
                  onToggleFavorite={toggleFavorite}
                  onDetails={setSelectedProduct}
                />
              ))}
            </div>
          )}
        </section>

        <section className="favorites-section">
          <h2>Избранное ({favoriteProducts.length})</h2>

          {favoriteProducts.length === 0 ? (
            <p className="cart-empty">
              Вы пока не добавили товары в избранное.
            </p>
          ) : (
            <div className="react-products">
              {favoriteProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAdd={addToCart}
                  isFavorite={true}
                  onToggleFavorite={toggleFavorite}
                  onDetails={setSelectedProduct}
                />
              ))}
            </div>
          )}
        </section>

        <section className="cart-section">
          <h2>Корзина ({totalQuantity})</h2>

          {cart.length === 0 ? (
            <p className="cart-empty">Корзина пока пуста.</p>
          ) : (
            <div className="cart-list">
              {cart.map((item) => (
                <div className="cart-item" key={item.id}>
                  <div className="cart-item-info">
                    <h3>{item.name}</h3>
                    <p>{formatPrice(item.price)} за шт.</p>
                    <strong>
                      {formatPrice(item.price * item.quantity)}
                    </strong>
                  </div>

                  <div className="cart-item-controls">
                    <button
                      type="button"
                      onClick={() => decreaseQuantity(item.id)}
                    >
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      type="button"
                      onClick={() => increaseQuantity(item.id)}
                    >
                      +
                    </button>

                    <button
                      type="button"
                      className="cart-remove"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Удалить
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="cart-total">
            <span>Итого:</span>
            <strong>{formatPrice(totalPrice)}</strong>
          </div>

          <button
            type="button"
            className="cart-clear"
            onClick={clearCart}
          >
            Очистить корзину
          </button>
        </section>

        <section className="checkout-section">
          <h2>Оформление заказа</h2>

          {orderSuccess && (
            <div className="order-success" role="status">
              {orderSuccess}
            </div>
          )}

          {cart.length === 0 ? (
            <p className="cart-empty">
              Добавьте товары в корзину, чтобы оформить заказ.
            </p>
          ) : (
            <form className="checkout-form" onSubmit={handleCheckout}>
              <label>
                ФИО
                <input
                  type="text"
                  name="customerName"
                  placeholder="Введите ваше ФИО"
                  minLength="3"
                  required
                />
              </label>

              <label>
                Телефон
                <input
                  type="tel"
                  name="phone"
                  placeholder="+7 900 000-00-00"
                  pattern="[+]?[0-9\s()-]{10,}"
                  required
                />
              </label>

              <label>
                Электронная почта
                <input
                  type="email"
                  name="email"
                  placeholder="example@mail.ru"
                  required
                />
              </label>

              <label>
                Адрес доставки
                <textarea
                  name="address"
                  placeholder="Введите адрес доставки"
                  rows="3"
                  minLength="5"
                  required
                />
              </label>

              <div className="checkout-total">
                К оплате: {formatPrice(totalPrice)}
              </div>

              <button type="submit" className="checkout-button">
                Подтвердить заказ
              </button>
            </form>
          )}
        </section>
      </main>

      {selectedProduct && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="product-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              onClick={() => setSelectedProduct(null)}
              aria-label="Закрыть"
            >
              ×
            </button>

            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
            />

            <div className="modal-info">
              <span>{selectedProduct.category}</span>
              <h2 id="modal-title">{selectedProduct.name}</h2>
              <p>{selectedProduct.description}</p>

              <h3>Характеристики</h3>

              <ul>
                {selectedProduct.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>

              <strong>{formatPrice(selectedProduct.price)}</strong>

              <button
                type="button"
                onClick={() => {
                  addToCart(selectedProduct);
                  setSelectedProduct(null);
                }}
              >
                Добавить в корзину
              </button>
            </div>
          </div>
        </div>
      )}

      <footer className="app-footer">
        SPORTZONE — магазин спортивных товаров
      </footer>
    </div>
  );
}

export default App;