(() => {
  const KEY = "sportzone-cart";
  const products = {
    shoes:{name:"Беговые кроссовки",price:6990,image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",alt:"Красные беговые кроссовки"},
    equipment:{name:"Набор гантелей",price:3490,image:"https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=500",alt:"Набор гантелей"},
    clothes:{name:"Коврик для фитнеса",price:1590,image:"https://images.unsplash.com/photo-1518611012118-696072aa579a?w=500",alt:"Коврик для фитнеса"},
    backpack:{name:"Спортивный рюкзак",price:2490,image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",alt:"Спортивный рюкзак"},
    fitball:{name:"Фитбол",price:1990,image:"https://i5.walmartimages.com/seo/Premium-Fitness-Ball-Strap-Stability-Core-Strength-Balance-Trainer-Home-Gym-Physical-Therapy-Anti-Burst-Non-Slip-Exercise-Ball-65cm_af1aae89-0e4b-4571-9ef5-f5d459aedc83.58237393dde73d3686136eae5f6843cb.jpeg?odnBg=FFFFFF&odnHeight=573&odnWidth=573",alt:"Синий фитбол"},
    "jump-rope":{name:"Скакалка",price:790,image:"https://static.ananas.rs/assets/categories/sport_i_rekreacija/sprave_za_vezbanje/ostali_rekviziti.jpg",alt:"Спортивная скакалка"},
    shirt:{name:"Футболка спортивная",price:1890,image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",alt:"Спортивная футболка"},
    bottle:{name:"Бутылка для воды",price:690,image:"https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500",alt:"Бутылка для воды"},
    "resistance-band":{name:"Набор фитнес-резинок",price:990,image:"https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=500",alt:"Фитнес-резинки"},
    basketball:{name:"Баскетбольный мяч",price:2290,image:"https://images.unsplash.com/photo-1519861531473-9200262188bf?w=500",alt:"Баскетбольный мяч"}
  };
  products["running-shoes"]={name:"Кроссовки для бега Pro",price:7490,image:"https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=500",alt:"Чёрные беговые кроссовки"};
  products["basketball-shoes"]={name:"Баскетбольные кроссовки",price:8990,image:"https://images.unsplash.com/photo-1519861531473-9200262188bf?w=500",alt:"Баскетбольные кроссовки"};
  products["casual-sneakers"]={name:"Повседневные кроссовки",price:5990,image:"https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=500",alt:"Повседневные кроссовки"};
  const read = () => { try { const value=JSON.parse(localStorage.getItem(KEY)||"{}"); return value&&typeof value==="object"?value:{}; } catch { return {}; } };
  const save = cart => { try { localStorage.setItem(KEY,JSON.stringify(cart)); } catch {} updateBadges(); };
  const add = (id, quantity=1) => { if(!products[id]) return; const cart=read(); cart[id]=Math.min(99,Math.max(1,(Number(cart[id])||0)+quantity)); save(cart); };
  const set = (id, quantity) => { const cart=read(); if(!products[id]) return; if(quantity<=0) delete cart[id]; else cart[id]=Math.min(99,Math.max(1,quantity)); save(cart); };
  const remove = id => { const cart=read(); delete cart[id]; save(cart); };
  const count = () => Object.values(read()).reduce((sum,n)=>sum+(Number(n)||0),0);
  const format = value => new Intl.NumberFormat("ru-RU").format(value)+" ₽";
  const updateBadges = () => document.querySelectorAll("[data-cart-count]").forEach(node=>node.textContent=count());
  const addButton = (id, label="В корзину") => { const button=document.createElement("button"); button.type="button"; button.className="cart-add-button"; button.dataset.addToCart=id; button.textContent=label; return button; };
  document.addEventListener("click", event => {
    const button=event.target.closest("[data-add-to-cart]");
    if(!button) return;
    add(button.dataset.addToCart);
    const old=button.textContent; button.textContent="Добавлено ✓"; button.classList.add("is-added");
    window.setTimeout(()=>{button.textContent=old;button.classList.remove("is-added");},1200);
  });
  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".product-card").forEach(card=>{
      if(card.querySelector("[data-add-to-cart]")) return;
      const id=card.id; if(!products[id]) return;
      const link=card.querySelector('a[href^="product.html"]');
      if(link) link.insertAdjacentElement("beforebegin",addButton(id));
    });
    updateBadges();
  });
  window.SportzoneCart={products,read,add,set,remove,count,format,updateBadges};
})();