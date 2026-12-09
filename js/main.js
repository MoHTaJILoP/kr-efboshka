const orderDialog = document.getElementById("order-dialog");
const orderButtons = document.querySelectorAll(".product-card__button");
const closeDialogButton = document.getElementById("close-order-dialog");
const selectedProductInput = document.getElementById("selected-product");
const orderForm = document.getElementById("order-form");
const successMessage = document.getElementById("success-message");

if (orderDialog && selectedProductInput) {
    orderButtons.forEach((button) => {
        button.addEventListener("click", () => {
            selectedProductInput.value = button.dataset.product;
            orderDialog.showModal();
        });
    });
}

if (closeDialogButton && orderDialog) {
    closeDialogButton.addEventListener("click", () => {
        orderDialog.close();
    });
}

if (orderForm && successMessage && orderDialog) {
    orderForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const formElements = Array.from(orderForm.elements);

        formElements.forEach((element) => {
            if (element.willValidate) {
                element.removeAttribute("aria-invalid");
            }
        });

        if (!orderForm.checkValidity()) {
            formElements.forEach((element) => {
                if (element.willValidate && !element.checkValidity()) {
                    element.setAttribute("aria-invalid", "true");
                }
            });

            orderForm.reportValidity();
            return;
        }

        successMessage.hidden = false;
        orderForm.reset();
        orderDialog.close();
    });
}

const product = {
    name: "Беговые кроссовки",
    category: "Обувь",
    price: 6500,
    discount: 15,
    inStock: true,
    quantity: 12
};

const shopName = "SPORTZONE";
const deliveryPrice = 500;
const isPopular = true;

const finalPrice = product.price - (product.price * product.discount / 100);
const totalPrice = finalPrice + deliveryPrice;

const hasDiscount = product.discount > 0;
const isAvailable = product.inStock && product.quantity > 0;
const isAffordable = finalPrice < 7000;
const isRecommended = isAvailable && (isPopular || isAffordable);

console.log("Магазин:", shopName);
console.log("Название товара:", product.name);
console.log("Категория:", product.category);
console.log("Исходная цена:", product.price);
console.log("Скидка:", product.discount);
console.log("Цена со скидкой:", finalPrice);
console.log("Цена с доставкой:", totalPrice);
console.log("Есть скидка:", hasDiscount);
console.log("Товар доступен:", isAvailable);
console.log("Товар доступный по цене:", isAffordable);
console.log("Товар рекомендуется:", isRecommended);

function formatPrice(price) {
    return new Intl.NumberFormat("ru-RU", {
        style: "currency",
        currency: "RUB"
    }).format(price);
}

function calculateDiscount(price, discount) {
    return price - (price * discount / 100);
}

function getProductStatus(product) {
    if (!product.inStock || product.quantity <= 0) {
        return "Нет в наличии";
    }

    if (product.quantity <= 5) {
        return "Заканчивается";
    }

    return "В наличии";
}

function getProductDescription(product) {
    return `${product.name} — ${product.category}. Цена: ${formatPrice(product.price)}. ${getProductStatus(product)}.`;
}

console.log("ФОРМАТИРОВАНИЕ ЦЕНЫ:");
console.log(formatPrice(product.price));

console.log("РАСЧЁТ СКИДКИ:");
console.log(formatPrice(calculateDiscount(product.price, product.discount)));

console.log("СТАТУС ТОВАРА:");
console.log(getProductStatus(product));

console.log("КРАТКОЕ ОПИСАНИЕ:");
console.log(getProductDescription(product));

const catalog = document.querySelector(".catalog-products");

if (catalog) {
    const productsGrid = catalog.querySelector(".products-grid");
    const searchInput = document.getElementById("catalog-search");
    const categorySelect = document.getElementById("catalog-category");
    const sortSelect = document.getElementById("catalog-sort");
    const favoritesToggle = document.getElementById("favorites-toggle");
    const favoritesCount = document.getElementById("favorites-count");
    const resetButton = document.getElementById("catalog-reset");
    const resultsText = document.getElementById("catalog-results");

    if (
        productsGrid &&
        searchInput &&
        categorySelect &&
        sortSelect &&
        favoritesToggle &&
        favoritesCount &&
        resetButton &&
        resultsText
    ) {
        const productCards = Array.from(
            productsGrid.querySelectorAll(".product-card")
        );

        const storageKey = "sportzone-favorites";

        let favorites = [];

        try {
            const savedFavorites = JSON.parse(
                localStorage.getItem(storageKey)
            );

            if (Array.isArray(savedFavorites)) {
                favorites = savedFavorites.filter(
                    (id) => typeof id === "string"
                );
            }
        } catch (error) {
            favorites = [];
        }

        let showFavoritesOnly = false;

        const emptyMessage = document.createElement("p");
        emptyMessage.className = "catalog-empty";
        emptyMessage.textContent = "По вашему запросу ничего не найдено.";

        function saveFavorites() {
            try {
                localStorage.setItem(
                    storageKey,
                    JSON.stringify(favorites)
                );
            } catch (error) {
                console.warn("Не удалось сохранить избранное.");
            }
        }

        function updateFavorites() {
            productCards.forEach((card) => {
                const favoriteButton = card.querySelector(".favorite-button");

                if (!favoriteButton) {
                    return;
                }

                const isFavorite = favorites.includes(card.id);

                favoriteButton.setAttribute(
                    "aria-pressed",
                    String(isFavorite)
                );

                favoriteButton.setAttribute(
                    "aria-label",
                    isFavorite
                        ? "Убрать из избранного"
                        : "Добавить в избранное"
                );

                favoriteButton.textContent = isFavorite ? "♥" : "♡";
            });

            favoritesCount.textContent = favorites.length;

            favoritesToggle.setAttribute(
                "aria-pressed",
                String(showFavoritesOnly)
            );
        }

        function renderCatalog() {
            const searchValue = searchInput.value
                .trim()
                .toLocaleLowerCase("ru");

            const selectedCategory = categorySelect.value;
            const sortValue = sortSelect.value;

            let visibleProducts = productCards.filter((card) => {
                const name = (
                    card.dataset.name ||
                    card.querySelector(".product-card__title")?.textContent ||
                    ""
                ).toLocaleLowerCase("ru");

                const description = (
                    card.querySelector(".product-card__description")?.textContent ||
                    ""
                ).toLocaleLowerCase("ru");

                const category = card.dataset.category;
                const isFavorite = favorites.includes(card.id);

                const matchesSearch =
                    name.includes(searchValue) ||
                    description.includes(searchValue);

                const matchesCategory =
                    selectedCategory === "all" ||
                    category === selectedCategory;

                const matchesFavorites =
                    !showFavoritesOnly || isFavorite;

                return (
                    matchesSearch &&
                    matchesCategory &&
                    matchesFavorites
                );
            });

            if (sortValue === "asc") {
                visibleProducts.sort(
                    (a, b) =>
                        Number(a.dataset.price) - Number(b.dataset.price)
                );
            }

            if (sortValue === "desc") {
                visibleProducts.sort(
                    (a, b) =>
                        Number(b.dataset.price) - Number(a.dataset.price)
                );
            }

            productCards.forEach((card) => {
                card.hidden = true;
            });

            visibleProducts.forEach((card) => {
                card.hidden = false;
                productsGrid.appendChild(card);
            });

            if (visibleProducts.length === 0) {
                productsGrid.appendChild(emptyMessage);
            } else {
                emptyMessage.remove();
            }

            resultsText.textContent =
                `Найдено товаров: ${visibleProducts.length}`;

            updateFavorites();
        }

        productCards.forEach((card) => {
            const favoriteButton = card.querySelector(".favorite-button");

            if (!favoriteButton) {
                return;
            }

            favoriteButton.addEventListener("click", () => {
                if (favorites.includes(card.id)) {
                    favorites = favorites.filter(
                        (id) => id !== card.id
                    );
                } else {
                    favorites.push(card.id);
                }

                saveFavorites();
                renderCatalog();
            });
        });

        searchInput.addEventListener("input", renderCatalog);
        categorySelect.addEventListener("change", renderCatalog);
        sortSelect.addEventListener("change", renderCatalog);

        favoritesToggle.addEventListener("click", () => {
            showFavoritesOnly = !showFavoritesOnly;
            renderCatalog();
        });

        resetButton.addEventListener("click", () => {
            searchInput.value = "";
            categorySelect.value = "all";
            sortSelect.value = "default";
            showFavoritesOnly = false;

            renderCatalog();
        });

        renderCatalog();
    }
}
