const businessEmail = "candicescreations@example.com"; // Change this to your real email address.
const phoneNumber = "(618) 923-4683";
const products = [
  {id:1, name:"Custom Graphic T-Shirt", category:"T-Shirts", price:22, icon:"👕", desc:"Personalized tees for moms, teams, events, holidays, and businesses."},
  {id:2, name:"Personalized Tumbler", category:"Tumblers", price:28, icon:"🥤", desc:"Custom insulated tumblers with names, quotes, photos, or business designs."},
  {id:3, name:"Custom Koozie", category:"Koozies", price:8, icon:"🧊", desc:"Perfect for parties, weddings, cookouts, sports teams, and gifts."},
  {id:4, name:"Car Coaster Set", category:"Car Coasters", price:10, icon:"🚗", desc:"Cute custom car coasters with initials, patterns, photos, or sayings."},
  {id:5, name:"Personalized Tote Bag", category:"Bags", price:24, icon:"👜", desc:"Custom totes for teachers, bridesmaids, small businesses, and everyday use."},
  {id:6, name:"Business Logo Items", category:"Custom Gifts", price:35, icon:"✨", desc:"Branded shirts, tumblers, bags, and event items for your business."},
  {id:7, name:"Gift Bundle", category:"Custom Gifts", price:45, icon:"🎁", desc:"Mix-and-match custom gift sets made for any occasion."},
  {id:8, name:"Kids & Family Shirts", category:"T-Shirts", price:18, icon:"💗", desc:"Matching family shirts, birthday shirts, school spirit, and more."}
];
let cart = JSON.parse(localStorage.getItem("ccCart") || "[]");
const grid = document.getElementById("productGrid");
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const panel = document.getElementById("cartPanel");
const overlay = document.getElementById("overlay");
function money(n){return `$${n.toFixed(2)}`}
function renderProducts(filter="All"){
  grid.innerHTML = products.filter(p=>filter==="All"||p.category===filter).map(p=>`
    <article class="product">
      <div class="product-img" aria-hidden="true">${p.icon}</div>
      <div class="product-body">
        <span class="pill">${p.category}</span>
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <div class="price-row"><span>Starting at ${money(p.price)}</span><button class="add" onclick="addToCart(${p.id})">Add</button></div>
      </div>
    </article>`).join("");
}
function save(){localStorage.setItem("ccCart", JSON.stringify(cart)); renderCart();}
function addToCart(id){const p=products.find(x=>x.id===id); const item=cart.find(x=>x.id===id); item?item.qty++:cart.push({...p,qty:1}); save(); openCart();}
function removeFromCart(id){cart=cart.filter(x=>x.id!==id); save();}
function renderCart(){
  cartCount.textContent = cart.reduce((s,i)=>s+i.qty,0);
  cartItems.innerHTML = cart.length ? cart.map(i=>`<div class="cart-item"><div><strong>${i.name}</strong><br><small>${i.qty} × ${money(i.price)}</small></div><button onclick="removeFromCart(${i.id})">Remove</button></div>`).join("") : "<p>Your cart is empty.</p>";
  cartTotal.textContent = money(cart.reduce((s,i)=>s+i.price*i.qty,0));
}
function openCart(){panel.classList.add("open");overlay.classList.add("show");panel.setAttribute("aria-hidden","false")}
function closeCart(){panel.classList.remove("open");overlay.classList.remove("show");panel.setAttribute("aria-hidden","true")}
document.getElementById("openCart").onclick=openCart;document.getElementById("closeCart").onclick=closeCart;overlay.onclick=closeCart;document.getElementById("checkoutBtn").onclick=closeCart;
document.querySelectorAll(".filter,.category-strip a[data-filter]").forEach(btn=>btn.addEventListener("click",e=>{const filter=btn.dataset.filter||"All";document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b.dataset.filter===filter));renderProducts(filter)}));
document.getElementById("orderForm").addEventListener("submit", e=>{
  e.preventDefault(); const data=Object.fromEntries(new FormData(e.target));
  const order = cart.length ? cart.map(i=>`${i.qty} x ${i.name} (${money(i.price)} each)`).join("%0D%0A") : "No cart items selected - custom request only";
  const total = money(cart.reduce((s,i)=>s+i.price*i.qty,0));
  const subject = encodeURIComponent(`New order request from ${data.name}`);
  const body = `Name: ${encodeURIComponent(data.name)}%0D%0AEmail: ${encodeURIComponent(data.email)}%0D%0APhone: ${encodeURIComponent(data.phone||"")}%0D%0ANeeded By: ${encodeURIComponent(data.neededBy||"")}%0D%0A%0D%0AOrder Items:%0D%0A${order}%0D%0A%0D%0AEstimated Total: ${total}%0D%0A%0D%0ACustom Details:%0D%0A${encodeURIComponent(data.details||"")}%0D%0A%0D%0APhone: ${encodeURIComponent(phoneNumber)}`;
  window.location.href = `mailto:${businessEmail}?subject=${subject}&body=${body}`;
});
document.getElementById("year").textContent = new Date().getFullYear();
renderProducts(); renderCart();
