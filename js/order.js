const orderForm = document.getElementById("order-form");

if (orderForm) {
  const productRows = Array.from(document.querySelectorAll(".order-product"));
  const summaryItems = document.getElementById("order-summary-items");
  const totalElement = document.getElementById("order-total");
  const selectionHint = document.getElementById("order-selection-hint");
  const successBlock = document.getElementById("order-success");
  const successDetails = document.getElementById("order-success-details");

  const productNames = {
    shoes: "Беговые кроссовки",
    equipment: "Набор гантелей",
    clothes: "Коврик для фитнеса",
    backpack: "Спортивный рюкзак",
    fitball: "Фитбол",
    "jump-rope": "Скакалка",
    shirt: "Футболка спортивная",
    bottle: "Бутылка для воды",
    "resistance-band": "Набор фитнес-резинок",
    basketball: "Баскетбольный мяч"
  };

  const formatPrice = (price) => new Intl.NumberFormat("ru-RU").format(price) + " ₽";
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));

  function getSelectedProducts() {
    return productRows
      .filter((row) => row.querySelector(".order-product__check").checked)
      .map((row) => {
        const checkbox = row.querySelector(".order-product__check");
        const quantityInput = row.querySelector('input[type="number"]');
        const quantity = Math.min(99, Math.max(1, Number(quantityInput.value) || 1));
        const price = Number(row.dataset.price);
        return { id: checkbox.value, name: productNames[checkbox.value], price, quantity, subtotal: price * quantity };
      });
  }

  function updateOrder() {
    const selected = getSelectedProducts();
    let total = 0;

    productRows.forEach((row) => {
      const checked = row.querySelector(".order-product__check").checked;
      const quantityInput = row.querySelector('input[type="number"]');
      row.classList.toggle("is-selected", checked);
      quantityInput.disabled = !checked;
      if (checked) quantityInput.value = Math.min(99, Math.max(1, Number(quantityInput.value) || 1));
    });

    if (!selected.length) {
      summaryItems.innerHTML = '<p class="order-summary__empty">Вы ещё не выбрали товары.</p>';
      selectionHint.textContent = "Отметьте один или несколько товаров и укажите количество.";
    } else {
      summaryItems.innerHTML = selected.map((item) => {
        total += item.subtotal;
        return '<div class="order-summary__item"><span>' + escapeHtml(item.name) + ' × ' + item.quantity + '</span><strong>' + formatPrice(item.subtotal) + '</strong></div>';
      }).join("");
      selectionHint.textContent = "Выбрано позиций: " + selected.length + ". Количество можно настроить отдельно для каждой.";
    }

    totalElement.textContent = formatPrice(total);
    return selected;
  }

  productRows.forEach((row) => {
    row.querySelector(".order-product__check").addEventListener("change", updateOrder);
    row.querySelector('input[type="number"]').addEventListener("input", updateOrder);
    row.querySelector('input[type="number"]').addEventListener("change", updateOrder);
  });

  const requestedProduct = new URLSearchParams(window.location.search).get("product");
  if (requestedProduct) {
    const requestedRow = productRows.find((row) => row.dataset.product === requestedProduct);
    if (requestedRow) requestedRow.querySelector(".order-product__check").checked = true;
  }

  updateOrder();

  orderForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const selected = updateOrder();

    if (!selected.length) {
      selectionHint.textContent = "Сначала выберите хотя бы один товар.";
      document.getElementById("products-heading").scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    if (!orderForm.checkValidity()) {
      orderForm.reportValidity();
      return;
    }

    const customerName = document.getElementById("customer-name").value.trim();
    const delivery = document.getElementById("delivery");
    const deliveryName = delivery.options[delivery.selectedIndex].text;
    const total = selected.reduce((sum, item) => sum + item.subtotal, 0);

    successDetails.innerHTML =
      '<p><strong>Покупатель:</strong> ' + escapeHtml(customerName) + '</p>' +
      '<ul>' + selected.map((item) => '<li>' + escapeHtml(item.name) + ' — ' + item.quantity + ' шт. · ' + formatPrice(item.subtotal) + '</li>').join("") + '</ul>' +
      '<p><strong>Способ получения:</strong> ' + escapeHtml(deliveryName) + '</p>' +
      '<p><strong>Итого за товары:</strong> ' + formatPrice(total) + '</p>';

    successBlock.hidden = false;
    successBlock.scrollIntoView({ behavior: "smooth", block: "center" });
  });
}