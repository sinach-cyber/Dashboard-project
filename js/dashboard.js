if (!localStorage.getItem("token")) {
  window.location.href = "login.html";
}
function logout() {
  localStorage.removeItem("token");
  window.location.href = "login.html";
}
async function getCourses() {
  const res = await fetch("https://fakestoreapi.com/products");
  const data = await res.json();
  const container = document.getElementById("courseContainer");

  data.forEach(course => {
    const card = document.createElement("div");
    card.className = "course-card";

    card.innerHTML = `
    <img src="${course.image}" width="100">
    <h3>${course.title}</h3>
    <p>$${course.price}</p>
    <a href="course.html?id=${course.id}">View</a>
    `;
    container.appendChild(card);
  });
}
getCourses();