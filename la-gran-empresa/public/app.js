let catalogoActual = "";

// Navegación SPA
function navegar(vista){
document.querySelectorAll(".seccion").forEach(s=>s.classList.remove("activa"));
document.getElementById("vista-"+vista).classList.add("activa");
}

// Abrir catálogo
function abrirCatalogo(nombre){
navegar("catalogos");

document.getElementById("titulo-catalogo").innerText = nombre;

const map = {
Productos:"productos",
Conceptos:"conceptos",
Destinos:"destinos",
Unidades:"unidades"
};

catalogoActual = map[nombre];

cargarDatos();
}

// Cargar datos
async function cargarDatos(){
const res = await fetch(`/api/${catalogoActual}`);
const data = await res.json();

const tbody = document.querySelector("#tablaDatos tbody");
tbody.innerHTML="";

data.forEach(d=>{
tbody.innerHTML+=`
<tr>
<td>${d.id}</td>
<td>${d.nombre}</td>
<td>${d.descripcion}</td>
</tr>`;
});
}

// Guardar
document.getElementById("formCatalogo").addEventListener("submit", async e=>{
e.preventDefault();

const nombre = document.getElementById("cat-nombre").value;
const descripcion = document.getElementById("cat-desc").value;

await fetch(`/api/${catalogoActual}`,{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({nombre,descripcion})
});

e.target.reset();
cargarDatos();
});