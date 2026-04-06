function cargarPerros() {
  fetch("https://dog.ceo/api/breeds/list/all")
    .then(res => res.json())
    .then(data => {
      const contenedor = document.getElementById("contenedor");
      contenedor.innerHTML = "";

      const razas = data.message;

      // recorrer las razas
      for (let raza in razas) {
        const subrazas = razas[raza];

        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
          <h3>${raza}</h3>
          <p>Subrazas: ${subrazas.length}</p>
          <p>${subrazas.join(", ") || "No tiene subrazas"}</p>
        `;

        contenedor.appendChild(card);
      }
    })
    .catch(error => console.log(error));
}