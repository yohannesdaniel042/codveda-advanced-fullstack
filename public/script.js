const API_URL = "/api/products";

const productForm = document.getElementById("productForm");
const productList = document.getElementById("productList");

async function loadProducts() {
    try {
        const response = await fetch(API_URL);
        const products = await response.json();

        productList.innerHTML = "";

        if (products.length === 0) {
            productList.innerHTML = "<p>No products available yet.</p>";
            return;
        }

        products.forEach(product => {
            const div = document.createElement("div");
            div.className = "product";

            const info = document.createElement("div");
            const name = document.createElement("h3");
            name.textContent = product.name;

            const description = document.createElement("p");
            description.textContent = product.description || "No description";

            const price = document.createElement("p");
            price.textContent = `Price: $${product.price}`;

            info.append(name, description, price);

            const button = document.createElement("button");
            button.textContent = "Delete";
            button.className = "delete-btn";
            button.onclick = () => deleteProduct(product.id);

            div.append(info, button);
            productList.appendChild(div);
        });
    } catch (error) {
        productList.textContent = "Failed to load products.";
        console.error(error);
    }
}

productForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const product = {
        name: document.getElementById("name").value,
        description: document.getElementById("description").value,
        price: Number(document.getElementById("price").value)
    };

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(product)
        });

        if (!response.ok) {
            const error = await response.json();
            alert(error.error || "Could not add product.");
            return;
        }

        productForm.reset();
        loadProducts();
    } catch (error) {
        alert("Server connection failed.");
    }
});

async function deleteProduct(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            alert("Could not delete product.");
            return;
        }

        loadProducts();
    } catch (error) {
        alert("Server connection failed.");
    }
}

loadProducts();