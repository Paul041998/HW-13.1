const showCategories = () => {
  const parent = document.querySelector(".categories");
  if (!parent) return;

  const categoriesList = document.createElement("ul");

  categoriesList.addEventListener("click", (event) => {
    if (event.target && event.target.tagName === "LI") {
      const categoryId = event.target.getAttribute("data-category");
      const category = categories[categoryId];
      if (!category) return;
      showProductsByCategory(category);
    }
  });

  Object.values(categories).forEach((category) => {
    const element = document.createElement("li");
    element.textContent = category.name;
    element.setAttribute("data-category", category.id);
    categoriesList.appendChild(element);
  });

  parent.appendChild(categoriesList);
};

const showProductsByCategory = (category) => {
  const products = category.products;
  const parent = document.querySelector(".products");
  if (!parent) return;

  parent.innerHTML = "";

  const productsList = document.createElement("ul");

  productsList.addEventListener("click", (event) => {
    if (event.target && event.target.tagName === "LI") {
      const categoryId = event.target.getAttribute("data-category");
      const productId = event.target.getAttribute("data-product");

      const category = categories[categoryId];
      if (!category) return;

      const product = category.products.find((p) => p.id == productId);
      if (!product) return;

      showProductDetails(product, category);
    }
  });

  products.forEach((product) => {
    const element = document.createElement("li");
    element.textContent = `${product.name} - $${product.price}`;
    element.setAttribute("data-product", product.id);
    element.setAttribute("data-category", category.id);
    productsList.appendChild(element);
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
    const orderForm = document.getElementById("orderForm");
    if (orderForm) {
      orderForm.style.display = "block";
    }
    const orderMessageDiv = document.createElement("div");
    orderMessageDiv.textContent = `Вітаємо, ви хочете купити: ${product.name} за $${product.price}`;

    const orderMessage = document.querySelector(".order-details");
    if (orderMessage) {
      orderMessage.innerHTML = "";
      orderMessage.appendChild(orderMessageDiv);
    }
  });

  parent.appendChild(button);
};

showCategories();

const form = document.getElementById("orderForm");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  form.querySelectorAll(".error").forEach((e) => e.remove());

  let isValid = true;
  const name = form.name.value.trim();
  if (name.length < 3) {
    showError(form.name, "Введіть не менше як 3 символи");
    isValid = false;
  }
  if (form.city.value === "") {
    showError(form.city, "Оберіть місто");
    isValid = false;
  }
  if (form.warehouse.value === "") {
    showError(form.warehouse, "Введіть номер відділення");
    isValid = false;
  }
  if (form.payment.value === "") {
    showError(form.payment, "Оберіть спосіб оплати");
    isValid = false;
  }
  if (form.quantity.value < 1) {
    showError(form.quantity, "Кількість має бути не меншою за 1");
    isValid = false;
  }
  if (isValid) {
    const city = form.city.value;
    const warehouse = form.warehouse.value;
    const paymentSelect = form.payment;
    const payment = paymentSelect.options[paymentSelect.selectedIndex].text;
    const quantity = form.quantity.value;

    let formChecking = document.getElementById("formChecking");
    if (!formChecking) {
      formChecking = document.createElement("div");
      formChecking.id = "formChecking";

      form.appendChild(formChecking);
    }

    formChecking.innerHTML = `<h2>Ваші дані для замовлення:</h2><br>ПІБ: ${name}.</br>
     <br>Місто: ${city}.</br>
      <br>Відділення: ${warehouse}.</br>
      <br> Спосіб оплати: ${payment}.</br>
        <br>Кількість: ${quantity}.</br>`;
  }
});

function showError(input, message) {
  const error = document.createElement("div");
  error.className = "error";
  error.textContent = message;
  input.insertAdjacentElement("afterend", error);
}
