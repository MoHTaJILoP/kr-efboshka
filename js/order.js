(() => {
  const form = document.getElementById("order-form");
  if (!form) return;

  const rows = [...form.querySelectorAll(".order-product")];
  const summary = document.getElementById("order-summary-items");
  const totalNode = document.getElementById("order-total");
  const hint = document.getElementById("order-selection-hint");
  const success = document.getElementById("order-success");
  const successDetails = document.getElementById("order-success-details");
  const closeButton = document.getElementById("order-success-close");

  const formatPrice = (value) =>
    new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 0 }).format(value) + " ₽";

  const escapeHtml = (value) =>
    String(value).replace(/[&<>"']/g, (char) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[char]);

  function getSelected() {
    return rows
      .filter((row) => row.querySelector(".order-product__check").checked)
      .map((row) => {
        const checkbox = row.querySelector(".order-product__check");
        const quantityInput = row.querySelector('input[type="number"]');
        const quantity = Math.min(99, Math.max(1, Number(quantityInput.value) || 1));
        const price = Number(row.dataset.price);
        return {
          id: checkbox.value,
          name: row.querySelector(".order-product__name").textContent.trim(),
          quantity,
          price,
          subtotal: price * quantity
        };
      });
  }

  function renderOrder() {
    let selected = getSelected();
    let total = 0;

    rows.forEach((row) => {
      const checkbox = row.querySelector(".order-product__check");
      const quantity = row.querySelector('input[type="number"]');
      const isSelected = checkbox.checked;

      row.classList.toggle("is-selected", isSelected);
      quantity.disabled = !isSelected;

      if (isSelected) {
        const normalized = Math.min(99, Math.max(1, Number(quantity.value) || 1));
        if (document.activeElement !== quantity) quantity.value = normalized;
      }
    });

    selected = getSelected();

    if (selected.length === 0) {
      summary.innerHTML = '<p class="order-summary__empty">Выберите товары, чтобы увидеть их здесь.</p>';
      hint.textContent = "Пока ничего не выбрано. Можно добавить несколько товаров.";
    } else {
      summary.innerHTML = selected.map((item) => {
        total += item.subtotal;
        return '<div class="order-summary__item"><span>' +
          escapeHtml(item.name) + ' <small>× ' + item.quantity +
          '</small></span><strong>' + formatPrice(item.subtotal) + '</strong></div>';
      }).join("");

      hint.textContent = "Выбрано товаров: " + selected.length +
        ". Для каждой позиции можно указать своё количество.";
    }

    totalNode.textContent = formatPrice(total);
    return selected;
  }

  rows.forEach((row) => {
    const checkbox = row.querySelector(".order-product__check");
    const quantity = row.querySelector('input[type="number"]');

    checkbox.addEventListener("change", renderOrder);
    quantity.addEventListener("input", renderOrder);
    quantity.addEventListener("change", () => {
      quantity.value = Math.min(99, Math.max(1, Number(quantity.value) || 1));
      renderOrder();
    });
    quantity.addEventListener("blur", () => {
      if (checkbox.checked) {
        quantity.value = Math.min(99, Math.max(1, Number(quantity.value) || 1));
        renderOrder();
      }
    });
  });

  const requestedProduct = new URLSearchParams(window.location.search).get("product");
  if (requestedProduct) {
    const requestedRow = rows.find((row) => row.dataset.product === requestedProduct);
    if (requestedRow) requestedRow.querySelector(".order-product__check").checked = true;
  }

  renderOrder();

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const selected = renderOrder();
    if (selected.length === 0) {
      hint.textContent = "Сначала выберите хотя бы один товар.";
      document.getElementById("products-heading").scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const customerName = document.getElementById("customer-name").value.trim();
    const deliverySelect = document.getElementById("delivery");
    const deliveryName = deliverySelect.options[deliverySelect.selectedIndex].text;
    const total = selected.reduce((sum, item) => sum + item.subtotal, 0);

    successDetails.innerHTML =
      '<p><strong>Покупатель:</strong> ' + escapeHtml(customerName) + '</p>' +
      '<ul>' + selected.map((item) =>
        '<li>' + escapeHtml(item.name) + ' — ' + item.quantity +
        ' шт. · ' + formatPrice(item.subtotal) + '</li>'
      ).join("") + '</ul>' +
      '<p><strong>Способ получения:</strong> ' + escapeHtml(deliveryName) + '</p>' +
      '<p><strong>Итого:</strong> ' + formatPrice(total) + '</p>';

    success.hidden = false;
    success.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  closeButton.addEventListener("click", () => {
    window.location.href = "catalog.html";
  });
})();