// INITIAL DATA
let products = JSON.parse(localStorage.getItem("products")) || [
  {name:"Chicken Biriyani", price:2.0, offer:"Home Made", image:"images/chicken-biriyani.png"},
  {name:"Vegetable Curry", price:0.8, offer:"Fresh Daily", image:"images/vegetable-curry.png"},
  {name:"Dal Curry", price:0.7, offer:"Healthy", image:"images/dal-curry.png"},
  {name:"Chicken Curry", price:2.0, offer:"Home Made", image:"images/chicken-curry.png"},
  {name:"Mutton Curry", price:1.5, offer:"Fresh Daily", image:"images/mutton-curry.png"},
  {name:"Beef Curry", price:1.5, offer:"Fresh Daily", image:"images/beef-curry.png"},
  {name:"Chicken Noodles", price:1.3, offer:"Home Style", image:"images/chicken-noodles.png"},
  {name:"Macaroni Pasta", price:1.4, offer:"Home Made", image:"images/macaroni-pasta.png"}
];


// ELEMENTS
const productList = document.getElementById("productList");
const popup = document.getElementById("popup");
const popupImage = document.getElementById("popupImage");
const popupName = document.getElementById("popupName");
const popupPrice = document.getElementById("popupPrice");
const whatsappBtn = document.getElementById("whatsappBtn");
const popupClose = document.getElementById("popupClose");

const adminPanel = document.getElementById("adminPanel");
const adminToggleBtn = document.getElementById("adminToggleBtn");
const adminCloseBtn = document.getElementById("adminCloseBtn");
const adminForm = document.getElementById("adminForm");
const adminUser = document.getElementById("adminUser");
const adminPass = document.getElementById("adminPass");

const productAdmin = document.getElementById("productAdmin");
const productForm = document.getElementById("productForm");
const adminProductList = document.getElementById("adminProductList");

const prodIndex = document.getElementById("prodIndex");
const prodName = document.getElementById("prodName");
const prodPrice = document.getElementById("prodPrice");
const prodOffer = document.getElementById("prodOffer");
const prodImage = document.getElementById("prodImage");

// LOAD PRODUCTS
function loadProducts(){
  productList.innerHTML="";
  products.forEach((p,i)=>{
    productList.innerHTML+=`
      <div class="product" data-i="${i}">
        <div class="badge">${p.offer}</div>
        <img src="${p.image}">
        <h3>${p.name}</h3>
        <p>OMR ${p.price.toFixed(2)}</p>
      </div>`;
  });
  localStorage.setItem("products",JSON.stringify(products));
}
loadProducts();

// POPUP
productList.onclick=e=>{
  const card=e.target.closest(".product");
  if(!card)return;
  const p=products[card.dataset.i];
  popup.style.display="flex";
  popupImage.src=p.image;
  popupName.textContent=p.name;
  popupPrice.textContent=`OMR ${p.price.toFixed(2)}`;
  whatsappBtn.href=`https://wa.me/96878508512?text=`+
    encodeURIComponent(`Order:\n${p.name}\nPrice: OMR ${p.price.toFixed(2)}`);
};
popupClose.onclick=()=>popup.style.display="none";
popup.onclick=e=>{if(e.target===popup)popup.style.display="none"};

// ADMIN
adminToggleBtn.onclick=()=>adminPanel.classList.add("show");
adminCloseBtn.onclick=()=>adminPanel.classList.remove("show");

adminForm.onsubmit=e=>{
  e.preventDefault();
  if(adminUser.value==="nabrees123"&&adminPass.value==="nabrees123"){
    adminForm.classList.add("hidden");
    productAdmin.classList.remove("hidden");
    renderAdmin();
  }else alert("Invalid login");
};

productForm.onsubmit=e=>{
  e.preventDefault();
  const item={
    name:prodName.value,
    price:+prodPrice.value,
    offer:prodOffer.value,
    image:"images/"+prodImage.value
  };
  prodIndex.value===""?products.push(item):products[prodIndex.value]=item;
  productForm.reset();prodIndex.value="";
  loadProducts();renderAdmin();
};

function renderAdmin(){
  adminProductList.innerHTML="";
  products.forEach((p,i)=>{
    adminProductList.innerHTML+=`
      <div>${p.name}
      <button onclick="editItem(${i})">Edit</button>
      <button onclick="deleteItem(${i})">Delete</button></div>`;
  });
}
window.editItem=i=>{
  const p=products[i];
  prodIndex.value=i;
  prodName.value=p.name;
  prodPrice.value=p.price;
  prodOffer.value=p.offer;
  prodImage.value=p.image.replace("images/","");
};
window.deleteItem=i=>{
  if(confirm("Delete this item?")){
    products.splice(i,1);
    loadProducts();renderAdmin();
  }
};
