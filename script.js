// ================= PRELOADED DATA =================
let products = [
  {
    name: "Laptop Package",
    desc: "Dell laptop with charger, fragile",
    from: "Muscat – Ruwi",
    to: "Sohar – Industrial Area",
    gps: "https://maps.google.com/?q=23.5880,58.3829",
    charge: "4.500"
  },
  {
    name: "Office Documents",
    desc: "Confidential files, sealed envelope",
    from: "Muscat – Al Khuwair",
    to: "Barka – Commercial Area",
    gps: "https://maps.google.com/?q=23.6150,58.5300",
    charge: "2.000"
  },
  {
    name: "Restaurant Food Box",
    desc: "Packed hot meals, handle with care",
    from: "Muscat – Qurum",
    to: "Seeb – Al Hail",
    gps: "https://maps.google.com/?q=23.6450,58.1800",
    charge: "3.000"
  }
];

// Save to localStorage (force reload for demo)
localStorage.setItem("courierProducts", JSON.stringify(products));
products = JSON.parse(localStorage.getItem("courierProducts"));

// ================= ELEMENTS =================
const productGrid = document.getElementById("productGrid");
const loginPanel = document.getElementById("loginPanel");
const adminPanel = document.getElementById("adminPanel");
const adminList = document.getElementById("adminList");

const adminBtn = document.getElementById("adminBtn");
const closeLogin = document.getElementById("closeLogin");
const loginBtn = document.getElementById("loginBtn");
const adminUser = document.getElementById("adminUser");
const adminPass = document.getElementById("adminPass");
const closeAdmin = document.getElementById("closeAdmin");
const logoutBtn = document.getElementById("logoutBtn");

const prodName = document.getElementById("prodName");
const prodDesc = document.getElementById("prodDesc");
const prodFrom = document.getElementById("prodFrom");
const prodTo = document.getElementById("prodTo");
const prodGPS = document.getElementById("prodGPS");
const prodCharge = document.getElementById("prodCharge");
const addProduct = document.getElementById("addProduct");

let editIndex = null;

// ================= ADD YOUR DELIVERY POPUP ELEMENTS =================
const addDeliveryBtn = document.getElementById("addDeliveryBtn");
const deliveryPopup = document.getElementById("deliveryPopup");
const closePopup = document.getElementById("closePopup");
const shareWhatsapp = document.getElementById("shareWhatsapp");
const fromInput = document.getElementById("fromLocation");
const toInput = document.getElementById("toLocation");

// ================= LOAD PRODUCTS =================
function loadProducts() {
  products = JSON.parse(localStorage.getItem("courierProducts")) || [];
  productGrid.innerHTML = "";

  if(products.length === 0){
    productGrid.innerHTML = "<p>No deliveries available</p>";
  }

  products.forEach((p) => {
    productGrid.innerHTML += `
      <div class="card">
        <h3>${p.name}</h3>
        <p class="desc">${p.desc}</p>
        <p><strong>From:</strong> ${p.from}</p>
        <p><strong>To:</strong> ${p.to}</p>
        <p class="price">Delivery Charge: OMR ${p.charge}</p>
        <a href="${p.gps}" target="_blank" class="map-btn">📍 Open Location</a>
        <a href="https://wa.me/?text=${encodeURIComponent(
          `📦 Courier Delivery\n\nProduct: ${p.name}\nDescription: ${p.desc}\nFrom: ${p.from}\nTo: ${p.to}\nCharge: OMR ${p.charge}\nLocation: ${p.gps}`
        )}" target="_blank" class="wa-btn">Send via WhatsApp</a>
      </div>
    `;
  });

  localStorage.setItem("courierProducts", JSON.stringify(products));
  loadAdminList();
}

// ================= ADMIN PANEL LIST =================
function loadAdminList() {
  adminList.innerHTML = "";

  products.forEach((p,i)=>{
    adminList.innerHTML += `
      <div class="admin-item">
        <strong>${p.name}</strong>
        <div class="admin-actions">
          <button onclick="editProduct(${i})">✏️ Edit</button>
          <button onclick="deleteProduct(${i})" class="danger">🗑️ Delete</button>
        </div>
      </div>
    `;
  });
}

// ================= ADMIN LOGIN =================
adminBtn.onclick = ()=> loginPanel.style.display="block";
closeLogin.onclick = ()=> loginPanel.style.display="none";

loginBtn.onclick = ()=>{
  if(adminUser.value==="nabrees" && adminPass.value==="nabrees123"){
    loginPanel.style.display="none";
    adminPanel.style.display="block";
    loadAdminList();
  } else {
    alert("Invalid login");
  }
};

closeAdmin.onclick = ()=> adminPanel.style.display="none";
logoutBtn.onclick = ()=> adminPanel.style.display="none";

// ================= ADD / UPDATE =================
addProduct.onclick = ()=>{
  if(!prodName.value || !prodDesc.value || !prodFrom.value || !prodTo.value || !prodGPS.value || !prodCharge.value){
    alert("Fill all fields");
    return;
  }

  const data = {
    name: prodName.value,
    desc: prodDesc.value,
    from: prodFrom.value,
    to: prodTo.value,
    gps: prodGPS.value,
    charge: prodCharge.value
  };

  if(editIndex===null){
    products.push(data);
  } else {
    products[editIndex]=data;
    editIndex=null;
    addProduct.innerText="➕ Add / Update Delivery";
  }

  clearForm();
  localStorage.setItem("courierProducts", JSON.stringify(products));
  loadProducts();
};

// ================= EDIT =================
function editProduct(index){
  const p = products[index];
  editIndex = index;

  prodName.value=p.name;
  prodDesc.value=p.desc;
  prodFrom.value=p.from;
  prodTo.value=p.to;
  prodGPS.value=p.gps;
  prodCharge.value=p.charge;

  addProduct.innerText="✏️ Update Delivery";
}

// ================= DELETE =================
function deleteProduct(index){
  if(confirm("Delete this delivery?")){
    products.splice(index,1);
    localStorage.setItem("courierProducts", JSON.stringify(products));
    loadProducts();
  }
}

// ================= CLEAR FORM =================
function clearForm(){
  prodName.value="";
  prodDesc.value="";
  prodFrom.value="";
  prodTo.value="";
  prodGPS.value="";
  prodCharge.value="";
}

// ================= ADD YOUR DELIVERY POPUP =================
addDeliveryBtn.addEventListener("click", ()=> deliveryPopup.style.display="flex");
closePopup.addEventListener("click", ()=>{
  deliveryPopup.style.display="none";
  fromInput.value="";
  toInput.value="";
});

shareWhatsapp.addEventListener("click", ()=>{
  const from = fromInput.value.trim();
  const to = toInput.value.trim();

  if(!from || !to){
    alert("Please fill both From and To fields!");
    return;
  }

  const message=`📦 Delivery Details\nFrom: ${from}\nTo: ${to}`;
  const whatsappURL=`https://wa.me/?text=${encodeURIComponent(message)}`;
  window.open(whatsappURL,"_blank");

  deliveryPopup.style.display="none";
  fromInput.value="";
  toInput.value="";
});

// ================= INITIAL LOAD =================
loadProducts();
