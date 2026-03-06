const catalogo = [
{nombre:"Laptop Dell",categoria:"Tecnología",precio:3000},
{nombre:"Mouse Logitech",categoria:"Accesorios",precio:80},
{nombre:"Teclado Mecánico",categoria:"Accesorios",precio:150},
{nombre:"Monitor Samsung",categoria:"Tecnología",precio:900},
{nombre:"Disco SSD",categoria:"Almacenamiento",precio:200},
{nombre:"Memoria RAM 16GB",categoria:"Componentes",precio:350}
]

console.log(catalogo)

const contenedor = document.getElementById("catalogo")
const buscador = document.getElementById("buscador")
const total = document.getElementById("total")
const resultados = document.getElementById("resultados")

function mostrarProductos(lista){

contenedor.innerHTML=""

lista.forEach(producto=>{

const card = document.createElement("div")
card.className="card"

card.innerHTML=`
<h3>${producto.nombre}</h3>
<p>Categoría: ${producto.categoria}</p>
<p>Precio: $${producto.precio}</p>
<button>Ver más</button>
`

contenedor.appendChild(card)

})

resultados.textContent=lista.length

}

total.textContent=catalogo.length

mostrarProductos(catalogo)

buscador.addEventListener("keyup",()=>{

const texto=buscador.value.toLowerCase()

const filtrados=catalogo.filter(producto=>
producto.nombre.toLowerCase().includes(texto)
)

console.log(filtrados)

mostrarProductos(filtrados)

})