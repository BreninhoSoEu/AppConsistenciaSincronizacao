let cart = JSON.parse(localStorage.getItem("cart")) || [];
const loginSection = document.getElementById("login");
const appSection = document.getElementById("app");
const usuarionomeInput = document.getElementById("usuarionome");
const senhaInput = document.getElementById("senha");
const usuarioDisplay = document.getElementById("usuarionomeDisplay");
const produtoNome = document.getElementById("produtoNome");
const produtoPreco = document.getElementById("produtoPreco");
const produtoLista = document.getElementById("produtoLista");
const mudarTema = document.getElementById('mudarTema');



document.getElementById("btnLogin").addEventListener("click", () => {
  const usuarionome = usuarionomeInput.value;
  const senha = senhaInput.value;

  if (!usuarionome || !senha) {
    alert("Preencha tudo");
    return;
  }

  localStorage.setItem("usuario", usuarionome);
  showApp();
});

function showApp() {
  loginSection.classList.add("hidden");
  appSection.classList.remove("hidden");

  const usuario = localStorage.getItem("usuario");
  usuarioDisplay.innerText = "Usuário: " + usuario;

  renderCart();
}

window.onload = () => {
  const usuario = localStorage.getItem("usuario");
  if (usuario) showApp();
};

document.getElementById("logout").addEventListener("click", () => {
  localStorage.removeItem("usuario");
  location.reload();
});

document.getElementById("addProduct").addEventListener("click", () => {
  const name = produtoNome.value;
  const price = produtoPreco.value;

  if (!name || !price) {
    alert("Preencha tudo");
    return;
  }

  const product = { name, price };
  cart.push(product);

  localStorage.setItem("cart", JSON.stringify(cart));

  produtoNome.value = "";
  produtoPreco.value = "";

  renderCart();
});

mudarTema.addEventListener('click', () => {
  document.body.classList.toggle('dark');

  mudarTema.textContent =
    document.body.classList.contains('dark') ? '☀️' : '🌙';
});

function renderCart() {
  produtoLista.innerHTML = "";

  cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart.forEach((item, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      ${item.name} - R$ ${item.price}
      <button onclick="removeItem(${index})">X</button>
    `;

    produtoLista.appendChild(li);
  });
}

function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

window.addEventListener("storage", (event) => {
  if (event.key === "usuario") {
    location.reload();
  }

  if (event.key === "cart") {
    renderCart();
  }
});