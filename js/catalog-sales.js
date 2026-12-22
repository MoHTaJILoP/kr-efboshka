(() => {
  const input = document.getElementById("foot-length");
  const result = document.getElementById("shoe-size-result");
  const hint = document.getElementById("shoe-size-hint");
  if (input && result && hint) {
    const calculate = () => {
      const raw = input.value.trim();
      const length = Number(raw);
      if (!raw || !Number.isFinite(length) || length < 18 || length > 33) {
        result.textContent = "—";
        hint.textContent = "Введите длину стопы от 18 до 33 см.";
        hint.classList.add("is-invalid");
        return;
      }
      result.textContent = String(Math.round((length + 1.5) * 1.5));
      hint.textContent = "Результат приблизительный. У разных производителей размерная сетка может отличаться.";
      hint.classList.remove("is-invalid");
    };
    input.addEventListener("input", calculate);
    calculate();
  }
  document.querySelectorAll("[data-promo-copy]").forEach(button => {
    button.addEventListener("click", async () => {
      const code = button.dataset.promoCopy;
      const status = document.getElementById("promo-copy-status");
      try {
        await navigator.clipboard.writeText(code);
        if (status) status.textContent = "Промокод " + code + " скопирован.";
      } catch {
        if (status) status.textContent = "Ваш промокод: " + code + ". Скопируйте его вручную.";
      }
      button.querySelector("span").textContent = "Скопировано ✓";
      window.setTimeout(() => { button.querySelector("span").textContent = "Скопировать код"; }, 1600);
    });
  });
})();