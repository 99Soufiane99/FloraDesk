//select element

const reference = document.getElementById("references")
const quantitytotal = document.getElementById("quantity-total")
const valutotalstock = document.getElementById("valu-total")
const divplants = document.getElementById("divplants")


// variable

const plants = await getdatajson()



// functions

function afichierstatistique(data){
    let stockvalue = data.reduce((total, data)=>{
        return total += (data.quantity * data.price)
    },0)
    let contitytotal = data.reduce((total, data)=>{
        return total += data.quantity
    },0)
    valutotalstock.textContent = `${stockvalue} DH`
    quantitytotal.textContent = `${contitytotal}`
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
    imageplant.className = "max-w-60 max-h-80 p-3"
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
    buttonmodifier.className = "flex-1 bg-green-100 text-green-700 py-2 rounded-md"
    buttonmodifier.textContent = "modifier"
    const buttonsuprimer = document.createElement("button")
    buttonsuprimer.className = "flex-1 bg-red-100 text-green-700 py-2 rounded-md"
    buttonsuprimer.textContent = "sumprimer"
    divbutton.append(buttonmodifier, buttonsuprimer)
    divcontent.append(name, scientificname, quantity, prixplant)
    articleplant.append(spanplant, imageplant, divcontent, divbutton)
    divplants.append(articleplant)

}

function afichierplant(data){
    data.forEach(data =>{
        cartplant(data)
    })
}

async function getdatajson(){
    const response = await fetch("./plants.json")
    const data = await response.json()
    return data.plants
    
}



// functions
afichierplant(plants)
console.log(afichierstatistique(plants))

