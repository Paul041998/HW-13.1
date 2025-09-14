let selectedProduct = null;


const showCategories = () => {
  const parent = document.querySelector(".categories");
  if (!parent) return;
  parent.innerHTML = "";

  const categoriesList = document.createElement("ul");
  Object.values(categories).forEach(category => {
    const li = document.createElement("li");
    li.textContent = category.name;
    li.setAttribute("data-category", category.id);
    categoriesList.appendChild(li);
  });

  categoriesList.addEventListener("click", (event) => {
    if (event.target && event.target.tagName === "LI") {
      const categoryId = event.target.getAttribute("data-category");
      const category = categories[categoryId];
      if (!category) return;
      showProductsByCategory(category);
    }
  });

  parent.appendChild(categoriesList);
};

const showProductsByCategory = (category) => {
  const parent = document.querySelector(".products");
  if (!parent) return;
  parent.innerHTML = "";

  const productsList = document.createElement("ul");
  category.products.forEach(product => {
    const li = document.createElement("li");
    li.textContent = `${product.name} - $${product.price}`;
    li.setAttribute("data-product", product.id);
    li.setAttribute("data-category", category.id);
    productsList.appendChild(li);
  });

  productsList.addEventListener("click", (event) => {
    if (event.target && event.target.tagName === "LI") {
      const categoryId = event.target.getAttribute("data-category");
      const productId = event.target.getAttribute("data-product");
      const category = categories[categoryId];
      if (!category) return;
      const product = category.products.find(p => p.id == productId);
      if (!product) return;
      showProductDetails(product, category);
    }
  });

  parent.appendChild(productsList);
};

const showProductDetails = (product, category) => {
  const parent = document.querySelector(".info");
  if (!parent) return;
  parent.innerHTML = `
    <h2>${product.name}</h2>
    <p><strong>Category:</strong> ${category.name}</p>
    <p><strong>Price:</strong> $${product.price}</p>
    <p><strong>Description:</strong> ${product.description}</p>
  `;

  const button = document.createElement("button");
  button.textContent = "Buy";
  button.addEventListener("click", () => {
    selectedProduct = product;
    const orderForm = document.getElementById("orderForm");
    if (orderForm) orderForm.style.display = "block";
  });

  parent.appendChild(button);
};

function showError(input, message) {
  const error = document.createElement("div");
  error.className = "error";
  error.textContent = message;
  input.insertAdjacentElement("afterend", error);
}

const createBackButton = (parent) => {
  const backBtn = document.createElement("button");
  backBtn.textContent = "Назад";
  backBtn.addEventListener("click", () => {
    const wrapper = document.querySelector(".wrapper");
    wrapper.innerHTML = `<div class="categories"></div><div class="products"></div><div class="info"></div>`;
    const orderForm = document.getElementById("orderForm");
    if (orderForm) { orderForm.style.display = "none"; orderForm.reset(); }
    selectedProduct = null;
    showCategories();
  });
  parent.appendChild(backBtn);
};

const showOrders = () => {
  const wrapper = document.querySelector(".wrapper");
  wrapper.innerHTML = "<h2>Мої замовлення</h2>";
  const orderForm = document.getElementById("orderForm");
  if (orderForm) orderForm.style.display = "none";

  const orders = JSON.parse(localStorage.getItem("orders") || "[]");

  if (orders.length === 0) {
    wrapper.innerHTML += "<p>Замовлень ще немає</p>";
    createBackButton(wrapper);
    return;
  }

  const list = document.createElement("ul");
  orders.forEach((order, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <strong>${order.productName}</strong><br>
      Ціна: $${order.productPrice}<br>
      Кількість: ${order.quantity}<br>
      Дата: ${order.date}<br>
    `;
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Видалити";
    deleteBtn.addEventListener("click", () => {
      orders.splice(index, 1);
      localStorage.setItem("orders", JSON.stringify(orders));
      showOrders();
    });
    li.appendChild(deleteBtn);
    list.appendChild(li);
  });

  wrapper.appendChild(list);
  createBackButton(wrapper);
};


showCategories();

document.getElementById("orderForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.target;
  form.querySelectorAll(".error").forEach(e => e.remove());

  if (!selectedProduct) {
    alert("Спершу оберіть товар!");
    return;
  }

  let isValid = true;
  const name = form.name.value.trim();
  if (name.length < 3) { showError(form.name, "Введіть не менше як 3 символи"); isValid = false; }
  if (form.city.value === "") { showError(form.city, "Оберіть місто"); isValid = false; }
  if (form.warehouse.value === "") { showError(form.warehouse, "Введіть номер відділення"); isValid = false; }
  if (form.payment.value === "") { showError(form.payment, "Оберіть спосіб оплати"); isValid = false; }
  if (!form.quantity.value || form.quantity.value < 1) { showError(form.quantity, "Кількість має бути не меншою за 1"); isValid = false; }

  if (!isValid) return;

  const orders = JSON.parse(localStorage.getItem("orders") || "[]");
  orders.push({
    productName: selectedProduct.name,
    productPrice: selectedProduct.price,
    quantity: form.quantity.value,
    date: new Date().toLocaleString()
  });
  localStorage.setItem("orders", JSON.stringify(orders));

  form.reset();
  form.style.display = "none";
  selectedProduct = null;
  alert("Замовлення оформлено!");
});

document.querySelector(".my-orders").addEventListener("click", showOrders);