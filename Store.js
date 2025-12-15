// store.js
document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("product-grid");

  if (!grid) return;

  grid.innerHTML = PRODUCTS.map(product => `
    <div class="col-lg-3 col-md-4 col-6 mb-4">
      <div class="card border-0 bg-light h-100">
        <div class="card-body text-center">
          <img src="${product.img}" width="230" height="200" class="img-fluid mb-3" alt="${product.name}">
          <h6>${product.name}</h6>
          <p>₦${product.price.toLocaleString()}</p>
          <button class="btn btn-dark w-100 add-to-cart" data-id="${product.id}">Add to Cart</button>
        </div>
      </div>
    </div>
  `).join("");
});