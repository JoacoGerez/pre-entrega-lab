let [, , method, resource] = process.argv;

method = method.toUpperCase();
resource = resource.toLowerCase();

if (method == "DELETE" && resource.startsWith("products/")) {
  const id = parseInt(resource.split("/")[1]);

  fetch(`https://fakestoreapi.com/products/${id}`, {
    method: "DELETE",
  })
    .then((response) => response.json())
    .then((data) => console.log(data));
}

if (method == "POST" && resource == "products") {
  const product = {
    title: process.argv[4],
    price: process.argv[5],
    category: process.argv[6],
  };

  fetch("https://fakestoreapi.com/products", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product),
  })
    .then((response) => response.json())
    .then((data) => console.log(data));
}

if (method == "GET" && resource == "products") {
  fetch('https://fakestoreapi.com/products')
  .then(response => response.json())
  .then(data => console.log(data));
}
