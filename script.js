// ABAS
function openTab(tab){
document.querySelectorAll(".tab").forEach(t=>t.classList.remove("active"))
document.getElementById(tab).classList.add("active")
}

// CONTA
function createAccount(){
let name=document.getElementById("username").value
localStorage.setItem("mz_user",name)
showUser()
}

function showUser(){
let user=localStorage.getItem("mz_user")
if(user){
document.getElementById("userInfo").innerHTML="Conectado como: "+user
}
}
showUser()

// PUBLICAR PRODUTO
function publishProduct(){
let name=document.getElementById("productName").value
let price=document.getElementById("productPrice").value
let file=document.getElementById("productImage").files[0]
if(!name||!price||!file){alert("Preencha tudo"); return}
let reader=new FileReader()
reader.onload=function(){
let product={name,price,image:reader.result}
let products=JSON.parse(localStorage.getItem("mz_products")||"[]")
products.push(product)
localStorage.setItem("mz_products",JSON.stringify(products))
loadProducts()
}
reader.readAsDataURL(file)
}

function loadProducts(){
let products=JSON.parse(localStorage.getItem("mz_products")||"[]")
let box=document.getElementById("products")
box.innerHTML=""
products.reverse().forEach(p=>{
box.innerHTML+=`
<div class="card">
<img src="${p.image}">
<h3>${p.name}</h3>
<p>${p.price} MT</p>
<a href="https://wa.me/258858903916" target="_blank">
<button>Contactar</button>
</a>
</div>`
})
}
loadProducts()

// CLIMA REAL ONLINE
async function loadWeather(){
let cities=["Maputo","Beira","Nampula","Tete","Quelimane"]
let box=document.getElementById("weatherBox")
box.innerHTML=""
for(let city of cities){
try{
let res=await fetch(`https://wttr.in/${city}?format=j1`)
let data=await res.json()
let temp=data.current_condition[0].temp_C
box.innerHTML+=`
<div class="card">
<h3>${city}</h3>
<p>🌡️ ${temp}°C</p>
</div>`
}catch{
box.innerHTML+=`
<div class="card">
<h3>${city}</h3>
<p>indisponível</p>
</div>`
}
}
}
loadWeather()

// NOTICIAS AUTOMATICAS
function loadNews(){
let news=[
"MZ mack conecta compradores e vendedores",
"Economia digital cresce em Moçambique",
"Novas oportunidades online surgindo",
"Marketplace digital é o futuro"
]
let box=document.getElementById("newsBox")
box.innerHTML=""
news.forEach(n=>{
box.innerHTML+=`<div class="card">${n}</div>`
})
}
loadNews()
