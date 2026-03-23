const params = new URLSearchParams(window.location.search);
const id = params.get("id");

async function getCourse() {
  const res = await fetch(`https://fakestoreapi.com/products/${id}`);
  const data = await res.json();

  document.getElementById("courseDetail").innerHTML = `
  <h2>${data.title}</h2>
  <img src="${data.image}" width="200">
  <p>${data.description}</p>
  <p>$${data.price}</p>
  `;
}
getCourse();