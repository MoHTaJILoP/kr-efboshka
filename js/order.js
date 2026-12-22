(() => {
  const cartApi=window.SportzoneCart;
  const list=document.getElementById("cart-items");
  if(!cartApi||!list) return;
  const form=document.getElementById("checkout-form");
  const empty=document.getElementById("cart-empty");
  const content=document.getElementById("cart-content");
  const subtotalNode=document.getElementById("cart-subtotal");
  const deliveryNode=document.getElementById("cart-delivery");
  const totalNode=document.getElementById("cart-total");
  const countNode=document.getElementById("cart-item-count");\n  const discountRow=document.getElementById("cart-discount-row");\n  const discountNode=document.getElementById("cart-discount");\n  const promoInput=document.getElementById("order-promo-code");\n  const promoApply=document.getElementById("order-promo-apply");\n  const promoMessage=document.getElementById("order-promo-message");\n  const promoCodes={SPORT10:{type:"percent",value:10,min:0},START15:{type:"percent",value:15,min:5000},FIT500:{type:"fixed",value:500,min:3000}};\n  let appliedPromo="";
  const success=document.getElementById("checkout-success");
  const addressGroup=document.getElementById("address-group");
  const deliverySelect=document.getElementById("delivery-method");
  const money=cartApi.format;
  const escape=value=>String(value).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  function render(){
    const cart=cartApi.read();
    const entries=Object.entries(cart).filter(([id,qty])=>cartApi.products[id]&&Number(qty)>0);
    const count=entries.reduce((sum,[,qty])=>sum+Number(qty),0);
    const subtotal=entries.reduce((sum,[id,qty])=>sum+cartApi.products[id].price*Number(qty),0);
    const delivery=entries.length&&deliverySelect.value==="courier"?500:0;\n    const promo=promoCodes[appliedPromo];\n    const discount=promo&&subtotal>=promo.min?Math.min(subtotal,promo.type==="percent"?Math.round(subtotal*promo.value/100):promo.value):0;
    empty.hidden=entries.length>0; content.hidden=entries.length===0;
    list.innerHTML=entries.map(([id,qty])=>{const p=cartApi.products[id];const sizes=(()=>{try{return JSON.parse(localStorage.getItem("sportzone-cart-sizes")||"{}")}catch{return {}}})();const size=sizes[id]?" · Размер "+sizes[id]:"";return `<article class="cart-item" data-cart-row="${id}">
      <img class="cart-item__image" src="${p.image}" alt="${escape(p.alt)}" loading="lazy">
      <div class="cart-item__info"><a class="cart-item__name" href="product.html?id=${encodeURIComponent(id)}">${escape(p.name)}${size}</a><span class="cart-item__unit">${money(p.price)} / шт.</span>
      <button class="cart-item__remove" type="button" data-remove="${id}">Удалить</button></div>
      <div class="cart-item__controls"><div class="quantity-control"><button type="button" aria-label="Уменьшить количество" data-qty-minus="${id}">−</button><span>${qty}</span><button type="button" aria-label="Увеличить количество" data-qty-plus="${id}">+</button></div><strong>${money(p.price*Number(qty))}</strong></div>
    </article>`;}).join("");
    subtotalNode.textContent=money(subtotal); deliveryNode.textContent=delivery?money(delivery):"Бесплатно"; totalNode.textContent=money(subtotal+delivery-discount); countNode.textContent=count;\n    discountRow.hidden=discount<=0; discountNode.textContent="−"+money(discount);
    cartApi.updateBadges();
  }
  list.addEventListener("click",event=>{
    const remove=event.target.closest("[data-remove]");
    const plus=event.target.closest("[data-qty-plus]");
    const minus=event.target.closest("[data-qty-minus]");
    if(remove) cartApi.remove(remove.dataset.remove);
    if(plus){const cart=cartApi.read();cartApi.set(plus.dataset.qtyPlus,(Number(cart[plus.dataset.qtyPlus])||0)+1);}
    if(minus){const cart=cartApi.read();cartApi.set(minus.dataset.qtyMinus,(Number(cart[minus.dataset.qtyMinus])||0)-1);}
    render();
  });
  deliverySelect.addEventListener("change",()=>{addressGroup.hidden=deliverySelect.value!=="courier";document.getElementById("delivery-address").required=deliverySelect.value==="courier";render();});\n  promoApply.addEventListener("click",()=>{const code=promoInput.value.trim().toUpperCase();const promo=promoCodes[code];const subtotal=Object.entries(cartApi.read()).reduce((sum,[id,qty])=>sum+(cartApi.products[id]?.price||0)*Number(qty),0);if(!promo){appliedPromo="";promoMessage.textContent="Такого промокода нет.";promoMessage.classList.add("is-invalid");}else if(subtotal<promo.min){appliedPromo="";promoMessage.textContent="Для этого кода сумма товаров должна быть не меньше "+money(promo.min)+".";promoMessage.classList.add("is-invalid");}else{appliedPromo=code;promoInput.value=code;promoMessage.textContent="Промокод "+code+" применён.";promoMessage.classList.remove("is-invalid");}render();});
  form.addEventListener("submit",event=>{
    event.preventDefault();
    if(!cartApi.count()){render();return;}
    if(!form.reportValidity()) return;
    const cart=cartApi.read();
    const lines=Object.entries(cart).filter(([id,qty])=>cartApi.products[id]&&qty>0).map(([id,qty])=>({name:cartApi.products[id].name,quantity:qty,price:cartApi.products[id].price}));
    const subtotal=lines.reduce((sum,item)=>sum+item.price*item.quantity,0);\n    const promo=promoCodes[appliedPromo];\n    const discount=promo?Math.min(subtotal,promo.type==="percent"?Math.round(subtotal*promo.value/100):promo.value):0;\n    const total=subtotal+(deliverySelect.value==="courier"?500:0)-discount;
    const order={number:"SZ-"+Date.now().toString().slice(-7),date:new Date().toLocaleString("ru-RU"),customer:{name:form.elements.customerName.value,phone:form.elements.customerPhone.value,email:form.elements.customerEmail.value},delivery:deliverySelect.value,address:form.elements.deliveryAddress.value,items:lines,promo:appliedPromo,discount,total};
    try{localStorage.setItem("sportzone-last-order",JSON.stringify(order));const history=JSON.parse(localStorage.getItem("sportzone-orders")||"[]");history.unshift(order);localStorage.setItem("sportzone-orders",JSON.stringify(history.slice(0,20)));}catch{}
    appliedPromo="";\n    cartApi.removeAll?.();
    localStorage.removeItem("sportzone-cart");
    form.hidden=true; document.querySelector(".checkout-summary").hidden=true; success.hidden=false;
    success.innerHTML='<div class="checkout-success__mark">✓</div><h2>Заказ оформлен!</h2><p>Номер заказа: <strong>'+escape(order.number)+'</strong></p><p>Спасибо, '+escape(order.customer.name)+'! Заказ сохранён в демонстрационном режиме.</p><a class="checkout-button" href="catalog.html">Вернуться в каталог</a>';
    cartApi.updateBadges();
  });
  render();
})();