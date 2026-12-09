//element HTML

const reference = document.getElementById("references");
const quantitytotal = document.getElementById("quantity-total");
const valutotalstock = document.getElementById("valu-total");
const divplants = document.getElementById("divplants");
const divmodal = document.getElementById("divmodal");
const formajouter = document.getElementById("form-ajouter");
const formmodifier = document.getElementById("form-modifier");
const modalmodifier = document.getElementById("divmodal-modifier");
const serchinput = document.getElementById("serchinput");
const message = document.getElementById("message");
const wetherinformation = document.getElementById("wether-information");
const wetherdiv = document.getElementById("wetherdiv");
// variables

let plants = await getdatajson();
let idplantselectionne;

// affichages

function afichierstatistique(data) {

  let stockvalue = data.reduce((total, plant) => {
    return total + plant.quantity * plant.price;
  }, 0);
  let contitytotal = data.reduce((total, plant) => {
    return total + plant.quantity;
  }, 0);

  valutotalstock.textContent = `${stockvalue} DH`;
  quantitytotal.textContent = `${contitytotal}`;
  reference.textContent = data.length;
}

function afichierplant(data) {
  divplants.textContent = "";

  if (!data || data.length === 0) {
    divplants.textContent = "Aucune donnée disponible";
    return;
  }

  data.forEach((plant) => {
    cartplant(plant);
  });
}

function cartplant(data) {
  const articleplant = document.createElement("article");
  articleplant.className =
    "flex-1 min-w-60 max-w-70 bg-gray-200 p-5 rounded-lg";
  const spanplant = document.createElement("span");
  if (Number(data.quantity) <= 5) {
    spanplant.textContent = "stock critique";
    spanplant.className = "text-red-800 p-3 rounded-lg";
  }
  const imageplant = document.createElement("img");
  imageplant.src = `${data.image}`;
  imageplant.className = "w-full h-40 object-cover rounded-lg p-3";

  const divcontent = document.createElement("div");

  const name = document.createElement("h3");
  name.className = "font-bold text-lg";
  name.textContent = data.name;

  const scientificname = document.createElement("p");
  scientificname.className = "text-sm text-gray-500 mb-3";
  scientificname.textContent = data.scientificName;

  const quantity = document.createElement("p");
  quantity.className = "text-sm mb-2";
  quantity.textContent = `Quantity : ${data.quantity}`;

  const prixplant = document.createElement("p");
  prixplant.className = "text-sm mb-2";
  prixplant.textContent = `Prix : ${data.price} DH`;

  const divbutton = document.createElement("div");
  divbutton.className = "flex flex-wrap gap-2";

  const buttonmodifier = document.createElement("button");
  buttonmodifier.className = "flex-1 bg-green-500 text-white py-2 rounded-md";
  buttonmodifier.dataset.btnmodifier = `${data.id}`;
  buttonmodifier.textContent = "modifier";

  const buttonsuprimer = document.createElement("button");
  buttonsuprimer.className = "flex-1 bg-red-400 text-white py-2 rounded-md";
  buttonsuprimer.dataset.btnsuprimer = `${data.id}`;
  buttonsuprimer.textContent = "sumprimer";

  const categoris = document.createElement("p");
  categoris.className = "text-sm mb-2";
  categoris.textContent = `Categoris : ${data.category}`;

  divbutton.append(buttonmodifier, buttonsuprimer);
  divcontent.append(name, scientificname, quantity, categoris, prixplant);
  articleplant.append(spanplant, imageplant, divcontent, divbutton);
  divplants.append(articleplant);
}

async function getdatajson() {
  
  try{
    const response = await fetch("./plants.json")
    if(!response.ok){
      throw new Error("Erreur de chargement")
    }
    const data = await  response.json()
    return data.plants
  }
  catch(error){
    console.error(error.message)
    
  }
}

// Ajouter plante

function ajouterplants(event) {
  event.preventDefault();

  formajouter.querySelectorAll("span").forEach((error) => (error.textContent = ""));

  //regex
  const regexName = /^[a-zA-ZÀ-ÿ\s'-]+$/;
  const regexQuantity = /^\d+$/;
  const regexPrice = /^\d+(\.\d{1,2})?$/;
  const regexImage = /^https?:\/\/.+/;

  let isvalid = true;
  if (!regexName.test(formajouter.name.value)) {
    document.getElementById("error-name").textContent = "Nom invalide";
    isvalid = false;
  }
  // if (!regexName.test(formajouter.))
  if (!regexName.test(formajouter.scientificName.value)) {
    document.getElementById("error-scientificName").textContent =
      "Nom scientifique invalide";
    isvalid = false;
  }
  if (!regexName.test(formajouter.watering.value)) {
    document.getElementById("error-watering").textContent = "watering invalide";
    isvalid = false;
  }

  if (!regexName.test(formajouter.exposition.value)) {
    document.getElementById("error-exposition").textContent = "exposition invalide";
    isvalid = false;
  }

  if(!formajouter.category.value){
    document.getElementById("error-category").textContent = "choisire une categorie"
    isvalid = false;
  }

  if (!regexQuantity.test(formajouter.quantity.value)) {
    document.getElementById("error-quantity").textContent = "Quantité invalide";
    isvalid = false;
  }

  if (!regexPrice.test(formajouter.price.value)) {
    document.getElementById("error-price").textContent = "Prix invalide";
    isvalid = false;
  }

  if (!regexImage.test(formajouter.urlimage.value)) {
    document.getElementById("error-image").textContent = "URL image invalide";
    isvalid = false;
  }
    if(!isvalid) return;

  let newplant = {
    id: `plt-${Date.now()}`,
    name: formajouter.name.value,
    scientificName: formajouter.scientificName.value,
    category: formajouter.category.value,
    exposition: formajouter.exposition.value,
    watering: formajouter.watering.value,
    quantity: Number(formajouter.quantity.value),
    price: Number(formajouter.price.value),
    image: formajouter.urlimage.value,
  };

  let existplanet = plants.find((plant) => plant.name.toLowerCase() === newplant.name.toLowerCase());

  if (!existplanet) {
    plants.push(newplant);
    formajouter.reset();
    afichierplant(plants);
    afichierstatistique(plants);
    afficherMessage("Plante ajouter avec succès")
    divmodal.classList.add("hidden");
  }
}

// supprimer plante
function plantssuprimer(event) {
  let button = event.target.closest("[data-btnsuprimer]")
  let idplant = button.dataset.btnsuprimer;

  if (!confirm("Voulez-vous vraiment supprimer cette plante ?")) {
    return;
  }

  plants = plants.filter((p) => p.id != idplant);
  afficherMessage("Plante supprimée avec succès");
  afichierplant(plants);
  afichierstatistique(plants);
}

// modifier plante
function ouvrirModalModifier(event) {
  let button = event.target.closest("[data-btnmodifier]")
  
  if(!button) return;
  idplantselectionne = button.dataset.btnmodifier;
  const plant = plants.find((p) => p.id === idplantselectionne);

  modalmodifier.classList.remove("hidden");

  formmodifier.elements.name.value = plant.name;
  formmodifier.elements.quantity.value = plant.quantity;
  formmodifier.elements.price.value = plant.price;
  formmodifier.elements.category.value = plant.category;
}

function modifierPlant(event) {
  event.preventDefault();

  const regexName = /^[a-zA-ZÀ-ÿ\s'-]+$/;
  const regexQuantity = /^\d+$/;
  const regexPrice = /^\d+(\.\d+)?$/;

  formmodifier.querySelectorAll("span").forEach((error) => (error.textContent = ""));

  const plant = plants.find((p) => p.id === idplantselectionne);
  if(!plant){
    afficherMessage("Plante introuvable")
    modalmodifier.classList.add("hidden")
  }
  let isvalid = true;
  if (!regexName.test(formmodifier.elements.name.value.trim())) {
    document.getElementById("error-namemodifier").textContent = "Nom invalide";
    isvalid = false;
  }

  if (!regexQuantity.test(formmodifier.elements.quantity.value)) {
    document.getElementById("error-quantitymodifier").textContent =
      "Quantité invalide";
    isvalid = false;
  }

  if (!regexPrice.test(formmodifier.elements.price.value)) {
    document.getElementById("error-prixmodifier").textContent = "Prix invalide";
    isvalid = false;
  }

   if(!formmodifier.elements.category.value){
    document.getElementById("error-category-modifier").textContent = "choisire une categorie"
    isvalid = false
  }
  if(!isvalid) return;

  plant.name = formmodifier.elements.name.value.trim();
  plant.quantity = Number(formmodifier.elements.quantity.value);
  plant.price = Number(formmodifier.elements.price.value);
  plant.category = formmodifier.elements.category.value;

  modalmodifier.classList.add("hidden");

  afichierplant(plants);
  afichierstatistique(plants);
  afficherMessage("Plante modifiée avec succès");
}

// recherche, filter, tri
function serching(event) {
  let value = event.target.value.toLowerCase();
  let filtered = plants.filter((p) => p.name.toLowerCase().includes(value));

  if (filtered.length === 0) {
    afichierplant(filtered)
  }
  afichierplant(plant);
}

function filtercategories(event) {
  let categoris = event.target.value;
  if (categoris === "all") return afichierplant(plants);
  let filterplant = plants.filter((p) => p.category === categoris);
  afichierplant(filterplant);
}

function trierPlants(event) {
  let choix = event.target.value;
  let plantsTries = [...plants];
  if (choix === "name-asc") {
    plantsTries.sort((a, b) => a.name.localeCompare(b.name));
  } else if (choix === "name-desc") {
    plantsTries.sort((a, b) => b.name.localeCompare(a.name));
  } else if (choix === "price-asc") {
    plantsTries.sort((a, b) => a.price - b.price);
  } else if (choix === "price-desc") {
    plantsTries.sort((a, b) => b.price - a.price);
  } else if (choix === "quantity-asc") {
    plantsTries.sort((a, b) => a.quantity - b.quantity);
  } else if (choix === "quantity-desc") {
    plantsTries.sort((a, b) => b.quantity - a.quantity);
  }

  afichierplant(plantsTries);
}

// afichermeteo
async function getgeolocation(ville) {

    let geo = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${ville}&count=10&language=en&format=json`,);
    if (!geo.ok) {
      throw new Error("erreur de la recherche de la ville");
    }
    let data = await geo.json();
    if (!data.results || data.results.length === 0) {
      throw new Error("Aucune ville trouve");
    }
    let dataa = data.results[0];
    if (dataa.country != "Morocco") {
      throw new Error("entrer une ville au maroc");
    }
    return dataa;

}

async function afichermeteo(event) {
  event.preventDefault();
  wetherinformation.textContent = "";
  let loader = document.createElement("div");
  loader.className ="h-6 w-6 animate-spin rounded-full border-4 border-gray-300 border-t-green-700";
  wetherinformation.append(loader);
  try {
    let ville = wetherdiv.elements.ville.value
    let geo = await getgeolocation(ville);
    let wetherresponse = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${geo.latitude}&longitude=${geo.longitude}&current=temperature_2m,precipitation,apparent_temperature,wind_speed_10m`,);
    
    if (!wetherresponse.ok) {
      throw new Error("erreur de connection");
    }
    let data = await wetherresponse.json();

    let temperature = data.current.temperature_2m;
    let precipitation = data.current.precipitation;
    let windd = data.current.wind_speed_10m;
        let conseil = "";

    if (precipitation > 0) {
      conseil = "Risque de pluie : réduire l'arrosage extérieur";
    } else if (temperature >= 35) {
      conseil = "Forte chaleur : surveiller l'hydratation des plantes";
    } else if (windd >= 30) {
      conseil = "Vent fort : protéger les plantes sensibles";
    } else {
      conseil = "Conditions normales : conserver l'entretien habituel";
    }

    wetherinformation.textContent = "";
    let paragraphe = document.createElement("p");
    paragraphe.textContent = `Ville : ${geo.name}`;
    let paragraphe2 = document.createElement("p");
    paragraphe2.textContent = `Température : ${temperature} ${data.current_units.temperature_2m}`;
    let wind = document.createElement("p");
    wind.textContent = `vitesse du vent : ${windd} ${data.current_units.wind_speed_10m}`;
    let paragraphe3 = document.createElement("p");
    paragraphe3.textContent = `Précipitations : ${precipitation} ${data.current_units.precipitation}`;
    let paragraphe4 = document.createElement("p")
    paragraphe4.textContent = `Conseil d'entretien : ${conseil}`

    wetherinformation.append(paragraphe, wind, paragraphe2, paragraphe3, paragraphe4);
  } catch (error) {
    wetherinformation.textContent = "";
    let paragraph = document.createElement("p");
    paragraph.textContent = error.message;
    wetherinformation.append(paragraph);
  }
}

// message confirmation
function afficherMessage(text) {
  message.textContent = text;
  message.classList.remove("hidden");

  setTimeout(() => {
    message.classList.add("hidden");
  }, 3000);
}

// declaration afichage
afichierplant(plants);
afichierstatistique(plants);

//event listener
serchinput.addEventListener("input", serching);

document.addEventListener("click", (event) => {
  let actionid = event.target.id;

  let actionannuler = event.target.dataset.annuler;

  if (actionannuler === "annuler") {
    formajouter.querySelectorAll("span").forEach((error) => (error.textContent = ""));
    
    formmodifier.querySelectorAll("span").forEach((error) => (error.textContent = ""));

    divmodal.classList.add("hidden");
    modalmodifier.classList.add("hidden");
  }

  if (actionid === "category-filter") {
    filtercategories(event);
  }

  if (actionid === "plant-sort") {
    trierPlants(event);
  }

  if (actionid === "ajouter-plant") {
    divmodal.classList.remove("hidden");
  }

  if (event.target.closest("[data-btnsuprimer]")) {
    plantssuprimer(event);
  }

  if (event.target.closest("[data-btnmodifier]")) {
    ouvrirModalModifier(event);
  }
});

document.addEventListener("submit", (event) => {
  if (event.target.id === "form-ajouter") {
    ajouterplants(event);
  }

  if (event.target.id === "form-modifier") {
    modifierPlant(event);
  }
  if (event.target.id === "wetherdiv") {
    afichermeteo(event);
  }
});
