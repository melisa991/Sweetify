const productSelect = document.getElementById("product");
const productPrice = document.getElementById("productPrice");


const urlParams = new URLSearchParams(window.location.search);
const selectedProduct = urlParams.get("product");

if (selectedProduct) {
    productSelect.value = selectedProduct;
}

function showPrice() {
    const selectedOption = productSelect.options[productSelect.selectedIndex];

if (selectedOption.dataset.price) {
        productPrice.textContent = "Price: €" + selectedOption.dataset.price;
    } else {
        productPrice.textContent = "Price: €0";
    }
}

showPrice();

productSelect.addEventListener("change",showPrice);