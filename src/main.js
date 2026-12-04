//element 

const reference = document.getElementById("references")
const quantitytotal = document.getElementById("quantity-total")
const valutotalstock = document.getElementById("valu-total")
const divplants = document.getElementById("divplants")
const btnajouterplant = document.getElementById("ajouter-plant")
const divmodal = document.getElementById("divmodal")
const formajouter = document.getElementById("form-ajouter")
const formmodifier = document.getElementById("form-modifier")
const modalmodifier = document.getElementById("divmodal-modifier")
const serchinput = document.getElementById("serchinput")
const wetherdiv = document.getElementById("wetherdiv")
const message = document.getElementById("message")


// variable

let plants = await getdatajson()
let idplantselectionne;

// functions

function ajoutercart(){
divmodal.classList.remove("hidden")
}

function afichierstatistique(data){

    reference.textContent = ''
    valutotalstock.textContent = ''
    quantitytotal.textContent = ''

    let stockvalue = data.reduce((total, data)=>{return total + data.quantity * data.price},0)
    let contitytotal = data.reduce((total, data)=>{return total + data.quantity},0)

    valutotalstock.textContent = `${stockvalue} DH`
    quantitytotal.textContent = `${contitytotal}`
    reference.textContent = data.length
}


function cartplant(data){
    const articleplant = document.createElement("article")
    articleplant.className = "flex-1 min-w-60 max-w-70 bg-gray-200 p-5 rounded-lg"
    const spanplant = document.createElement("span")
    if((Number(data.quantity) <= 5)){
        
        spanplant.textContent = "stock critique"
        spanplant.className = "text-red-800 p-3 rounded-lg"
    }
    const imageplant = document.createElement("img")
    imageplant.src = `${data.image}`
    imageplant.className = "w-full h-40 object-cover rounded-lg p-3"

    const divcontent = document.createElement("div")

    const name = document.createElement("h3")
    name.className = "font-bold text-lg"
    name.textContent = data.name

    const scientificname = document.createElement("p")
    scientificname.className = "text-sm text-gray-500 mb-3"
    scientificname.textContent = data.scientificName

    const quantity = document.createElement("p")
    quantity.className = "text-sm mb-2"
    quantity.textContent = `Quantity : ${data.quantity}`

    const prixplant = document.createElement("p")
    prixplant.className = "text-sm mb-2"
    prixplant.textContent = `Prix : ${data.price} DH`

    const divbutton = document.createElement("div")
    divbutton.className = "flex flex-wrap gap-2"

    const buttonmodifier = document.createElement("button")
    buttonmodifier.className = "flex-1 bg-green-500 text-white py-2 rounded-md"
    buttonmodifier.dataset.btnmodifier = `${data.id}`
    buttonmodifier.textContent = "modifier"

    const buttonsuprimer = document.createElement("button")
    buttonsuprimer.className = "flex-1 bg-red-400 text-white py-2 rounded-md"
    buttonsuprimer.dataset.btnsuprimer = `${data.id}`
    buttonsuprimer.textContent = "sumprimer"

    const categoris = document.createElement("p")
    categoris.className = "text-sm mb-2"
    categoris.textContent = `Categoris : ${data.category}`

    divbutton.append(buttonmodifier, buttonsuprimer)
    divcontent.append(name, scientificname, quantity, categoris, prixplant)
    articleplant.append(spanplant, imageplant, divcontent, divbutton)
    divplants.append(articleplant)

}

function afichierplant(data){

    divplants.textContent = ''

    if (!data) {
        divplants.textContent = "Aucune donnée disponible";
        return;
    }

    data.forEach(data =>{
        cartplant(data)
    })


}

async function getdatajson(){
    const response = await fetch("./plants.json")
    const data = await response.json()
    return data.plants
    
}

function ajouterplants(event){
    event.preventDefault()

    
    //regex

    const regexName = /^[a-zA-ZÀ-ÿ\s'-]+$/
    const regexQuantity = /^\d+$/
    const regexPrice = /^\d+(\.\d{1,2})?$/
    const regexImage = /^https?:\/\/.+/
    
    
    if (!regexName.test(formajouter.name.value)) {
        document.getElementById("error-name").textContent = "Nom invalide"
        return
    }

    if (!regexName.test(formajouter.scientificName.value)) {
        document.getElementById("error-scientificName").textContent = "Nom scientifique invalide"
        return
    }

    if (!regexQuantity.test(formajouter.quantity.value)) {
        document.getElementById("error-quantity").textContent = "Quantité invalide"
        return
    }

    if (!regexPrice.test(formajouter.price.value)) {
        document.getElementById("error-price").textContent = "Prix invalide"
        return
    }

    if (!regexImage.test(formajouter.urlimage.value)) {
        document.getElementById("error-image").textContent = "URL image invalide"
        return
    }

    let newplants = {
        id: `plt-${Date.now()}`,
        name: formajouter.name.value,
        scientificName: formajouter.scientificName.value,
        category: formajouter.category.value,
        exposition: formajouter.exposition.value,
        watering: formajouter.watering.value,
        quantity: Number(formajouter.quantity.value),
        price: Number(formajouter.price.value),
        image: formajouter.urlimage.value
    }
    
    let findplanet = plants.find(plant => plant.name === newplants.name)
    
    if(!(findplanet)){

        plants.push(newplants)
        formajouter.reset();
        afichierplant(plants)
        afichierstatistique(plants)
        divmodal.classList.add("hidden")
        
    }
    
}

function plantssuprimer(event){

    let idplant = event.target.dataset.btnsuprimer

    if(!confirm('Voulez-vous vraiment supprimer cette plante ?')){
    return
    }
    
    plants = plants.filter(p=>p.id != idplant)
    afficherMessage("Plante supprimée avec succès")
    afichierplant(plants)
    afichierstatistique(plants)
    
}


function ouvrirModalModifier(event){

    idplantselectionne = event.target.dataset.btnmodifier

    const plant = plants.find(p => p.id === idplantselectionne)

    modalmodifier.classList.remove("hidden")

    formmodifier.elements.name.value = plant.name
    formmodifier.elements.quantity.value = plant.quantity
    formmodifier.elements.price.value = plant.price
    formmodifier.elements.category.value = plant.category

}


function modifierPlant(event) {

    event.preventDefault();

    const regexName = /^[a-zA-ZÀ-ÿ\s'-]+$/;
    const regexQuantity = /^\d+$/;
    const regexPrice = /^\d+(\.\d+)?$/;

    const plant = plants.find(p => p.id === idplantselectionne);

    if (!regexName.test(formmodifier.elements.name.value.trim())) {
        document.getElementById("error-namemodifier").textContent = "Nom invalide";
        return;
    }

    if (!regexQuantity.test(formmodifier.elements.quantity.value)) {
        document.getElementById("error-quantitymodifier").textContent = "Quantité invalide";
        return;
    }

    if (!regexPrice.test(formmodifier.elements.price.value)) {
        document.getElementById("error-prixmodifier").textContent = "Prix invalide";
        return;
    }

    plant.name = formmodifier.elements.name.value.trim();
    plant.quantity = Number(formmodifier.elements.quantity.value);
    plant.price = Number(formmodifier.elements.price.value);
    plant.category = formmodifier.elements.category.value;

    modalmodifier.classList.add("hidden");

    afichierplant(plants);
    afichierstatistique(plants);
    afficherMessage("Plante modifiée avec succès");
}


function serching(event){
    console.log(event.target.value)
    let value = event.target.value.toLowerCase()
    let plant = plants.filter(p=>p.name.toLowerCase().includes(value))

    if (plant.length === 0) {
    divplants.textContent = "Aucun résultat trouvé";
    return;
    }
    afichierplant(plant)
    
}


function filtercategories(event){
    let categoris = event.target.value
    if(categoris === "all") return afichierplant(plants)
    let  filterplant = plants.filter(p=>p.category === categoris)
     afichierplant(filterplant)
}


function trierPlants(event) {

let choix = event.target.value;
let plantsTries = [...plants];
if (choix === "name-asc") {
    plantsTries.sort((a, b) => a.name.localeCompare(b.name));
    }

else if (choix === "name-desc") {
        plantsTries.sort((a, b) => b.name.localeCompare(a.name));
    }

else if (choix === "price-asc") {
        plantsTries.sort((a, b) => a.price - b.price);
    }

else if (choix === "price-desc") {
        plantsTries.sort((a, b) => b.price - a.price);
    }
    
else if (choix === "quantity-asc") {
        plantsTries.sort((a, b) => a.quantity - b.quantity);
    }
else if (choix === "quantity-desc") {
        plantsTries.sort((a, b) => b.quantity - a.quantity);
    }

    afichierplant(plantsTries);
}

async function getgeo(event){

    event.preventDefault()
    let ville = wetherdiv.elements.ville.value

    let geo = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${ville}&count=1&language=en&format=json`)
    let data =await geo.json()
    let dataa = await  data.results[0]
    if(dataa.country === "Morocco"){
    return dataa
    }
    else{
        console.log("entre regient en maroc")
    }
    
}

async function meteo(event){

    let geo = await getgeo(event)
    let meteo = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${geo.latitude}&longitude=${geo.longitude}&current=temperature_2m,precipitation,wind_speed_10m`)
    let data = await meteo.json()
    document.getElementById("wether-information").textContent = ''
    let paragraphe = document.createElement("p")
    paragraphe.textContent = `Ville : ${geo.name}`;
    let paragraphe2 = document.createElement("p")
    paragraphe2.textContent = `Température : ${data.current.temperature_2m} ${data.current_units.temperature_2m}`
    let wind = document.createElement("p")
    wind.textContent = `vitesse du vent : ${data.current.wind_speed_10m} ${data.current_units.wind_speed_10m}`
    let paragraphe3 = document.createElement("p")
    paragraphe3.textContent = `Précipitations : ${data.current.precipitation} ${data.current_units.precipitation}`

    document.getElementById("wether-information").append(paragraphe, wind, paragraphe2, paragraphe3)
    console.log(geo)
    console.log(data)
}

function afficherMessage(text) {
    message.textContent = text;
    message.classList.remove("hidden");

    setTimeout(() => {
        message.classList.add("hidden");
    }, 3000);
}
// declaration functions

afichierplant(plants)
afichierstatistique(plants)


//event listener

// document.getElementById("category-filter").addEventListener("click", filtercategories)
// document.getElementById("plant-sort").addEventListener("click", trierPlants)
// formajouter.addEventListener("submit",ajouterplants)

// btnajouterplant.addEventListener("click", ajoutercart)

// divplants.addEventListener("click", event=>{
    
//     if(event.target.dataset.btnsuprimer){
//         plantssuprimer(event)
//     }

//     if(event.target.dataset.btnmodifier){
//         ouvrirModalModifier(event)
//     }
    
// })
// formmodifier.addEventListener("submit", modifierPlant)

// wetherdiv.addEventListener("submit", meteo)
serchinput.addEventListener("input", serching)


document.addEventListener("click", event => {

    let actionid = event.target.id

    
    let actionannuler = event.target.dataset.annuler;
    
    if (actionannuler === "annuler") {
        formajouter.querySelectorAll("span").forEach(error => error.textContent = '')
        formmodifier.querySelectorAll("span").forEach(error => error.textContent = '')

    divmodal.classList.add("hidden");
    modalmodifier.classList.add("hidden");

    }

    if(actionid === "category-filter"){
        filtercategories(event)
    }

    if(actionid === "plant-sort"){
        trierPlants(event)
    }

    if(actionid === "ajouter-plant"){
        ajoutercart(event)
    }

    if(event.target.dataset.btnsuprimer){
        plantssuprimer(event)
    }

    if(event.target.dataset.btnmodifier){
        ouvrirModalModifier(event)
    }
    
});


document.addEventListener("submit", event =>{

    console.log(event.target.id)

    if(event.target.id === "form-ajouter"){
        ajouterplants(event)
    }

    if(event.target.id === "form-modifier"){
        modifierPlant(event)
    }
    if(event.target.id === "wetherdiv"){
        meteo(event)
    }
})