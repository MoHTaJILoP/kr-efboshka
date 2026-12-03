const orderDialog = document.getElementById("order-dialog");
const orderButtons = document.querySelectorAll(".product-card__button");
const closeDialogButton = document.getElementById("close-order-dialog");
const selectedProductInput = document.getElementById("selected-product");
const orderForm = document.getElementById("order-form");
const successMessage = document.getElementById("success-message");

// Работа модального окна заказа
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

// Обработка формы заказа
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

// Данные о товаре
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

// Арифметические операции
const finalPrice = product.price - (product.price * product.discount / 100);
const totalPrice = finalPrice + deliveryPrice;

// Операторы сравнения и логические операторы
const hasDiscount = product.discount > 0;
const isAvailable = product.inStock && product.quantity > 0;
const isAffordable = finalPrice < 7000;
const isRecommended = isAvailable && (isPopular || isAffordable);

// Вывод информации в консоль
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

// Функция форматирования цены
function formatPrice(price) {
    return new Intl.NumberFormat("ru-RU", {
        style: "currency",
        currency: "RUB"
    }).format(price);
}

// Функция расчёта скидки
function calculateDiscount(price, discount) {
    return price - (price * discount / 100);
}

// Функция определения статуса товара
function getProductStatus(product) {
    if (!product.inStock || product.quantity <= 0) {
        return "Нет в наличии";
    }

    if (product.quantity <= 5) {
        return "Заканчивается";
    }

    return "В наличии";
}

// Функция формирования краткого описания
function getProductDescription(product) {
    return `${product.name} — ${product.category}. Цена: ${formatPrice(product.price)}. ${getProductStatus(product)}.`;
}

// Вывод результатов работы функций
console.log("ФОРМАТИРОВАНИЕ ЦЕНЫ:");
console.log(formatPrice(product.price));

console.log("РАСЧЁТ СКИДКИ:");
console.log(formatPrice(calculateDiscount(product.price, product.discount)));

console.log("СТАТУС ТОВАРА:");
console.log(getProductStatus(product));

console.log("КРАТКОЕ ОПИСАНИЕ:");
console.log(getProductDescription(product));
