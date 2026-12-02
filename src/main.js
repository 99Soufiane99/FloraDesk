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
    divbutton.append(buttonmodifier, buttonsuprimer)
    divcontent.append(name, scientificname, quantity, prixplant)
    articleplant.append(spanplant, imageplant, divcontent, divbutton)
    divplants.append(articleplant)

}

function afichierplant(data){
    divplants.textContent = ''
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
    console.log(event.target)
    //regex

    const regexName = /^[a-zA-ZÀ-ÿ\s'-]+$/
    const regexQuantity = /^\d+$/
    const regexPrice = /^\d+(\.\d{1,2})?$/
    const regexImage = /^https?:\/\/.+/

    document.querySelectorAll(".error-message").forEach(error => {
        error.textContent = ""
    })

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
        afichierplant(plants)
        afichierstatistique(plants)
        divmodal.classList.add("hidden")
        
    }
    
}

function plantssuprimer(event){

    let idplant = event.target.dataset.btnsuprimer
    
    
    plants = plants.filter(p=>p.id != idplant)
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

    const plant = plants.find(p => p.id === idplantselectionne);

    plant.name = formmodifier.elements.name.value;
    plant.quantity = Number(formmodifier.elements.quantity.value);
    plant.price = Number(formmodifier.elements.price.value);
    plant.category = formmodifier.elements.category.value;

    modalmodifier.classList.add("hidden");

    afichierplant(plants);
    afichierstatistique(plants);
}

function serching(event){
    console.log(event.target.value)
    let value = event.target.value.toLowerCase()
    let plant = plants.filter(p=>p.name.toLowerCase().includes(value))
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


// declaration functions

afichierplant(plants)
afichierstatistique(plants)


//event listener

document.getElementById("category-filter").addEventListener("click", filtercategories)
document.getElementById("plant-sort").addEventListener("click", trierPlants)
formajouter.addEventListener("submit",ajouterplants)

btnajouterplant.addEventListener("click", ajoutercart)

divplants.addEventListener("click", event=>{
    
    if(event.target.dataset.btnsuprimer){
        plantssuprimer(event)
    }

    if(event.target.dataset.btnmodifier){
        ouvrirModalModifier(event)
    }
    
})
formmodifier.addEventListener("submit", modifierPlant)

serchinput.addEventListener("input", serching)



