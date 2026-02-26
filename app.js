const cards= document.querySelector("#cards");
const search = document.querySelector("#search");
const regionSelect = document.querySelector("#regionSelect");
const suggestions = document.querySelector("#suggestion");

let allCountries= []
fetch("https://restcountries.com/v3.1/all?fields=name,flags,population,capital,region")
  .then((response) => {
    if (!response.ok) {
      throw new Error("Error exist");
    }
    return response.json();
  })
  .then((data) => {
    allCountries = data;
    takenCountries(allCountries);
  })
  .catch((error) => {
    console.error("Hata:", error);
    cards.innerHTML = "<p>Data couldn't be taken.</p>";
  });

function formatNumber(n){
    return n.toLocaleString();
} 

function takenCountries(countries){
    countries.forEach((country)=>{
        const name = country.name.common;
        const flag = country.flags.png;
        const population = country.population;
        const region = country.region;
        const capital = country.capital;
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
        <img class = "flag" src="${flag}" alt="${name} flag">
        <div class = "card-body">
            <h3>${name}</h3>
            <p><b>Population: </b> ${formatNumber(population)}</p>
            <p><b>Region:</b> ${region}</p>
            <p><b>Capital:</b> ${capital}</p>
        </div>
        `;
        cards.appendChild(card)
    });
}

function getFiltered(searchN, selectedRegion){
    const searchNew = searchN.trim().toLowerCase();
    return allCountries.filter ((country) =>{
        const name = country.name.common.toLowerCase();
        const region = country.region;
        const matchName = name.includes(searchNew);
        let matchRegion;
        if(!selectedRegion){
            matchRegion= true;
        } else{
        if (region === selectedRegion){
            matchRegion = true
        }else {
            matchRegion = false
        }
    }
        return matchName && matchRegion;
});
}

function filters(){
    const searchC = search.value.trim().toLowerCase();
    const selectedRegion = regionSelect.value;
    const filtered = getFiltered(searchC, selectedRegion);
    takenCountries(filtered);
    updateSuggestion(searchC);
}

function updateSuggestion(sug){
   const selectedRegion = regionSelect.value;
   const matches = getFiltered(sug, selectedRegion);
    if (!sug.trim()) {
        suggestions.innerHTML = "";
        return;
  }
   suggestions.innerHTML = matches.map(c =>
    `<div class="suggestion-item" data-name="${c.name.common}">${c.name.common}</div>`
    ).join("");
}

suggestions.addEventListener("click", (sug)=>{
    const item = sug.target.closest(".suggestion-item")
    search.value = item.dataset.name;
    filters();
});

search.addEventListener("input",filters);
regionSelect.addEventListener("change", ()=>{
    filters();
    updateSuggestion(search.value.trim().toLowerCase());
});

document.addEventListener("click", (sug)=>{
    const clickedInside = sug.target.closest(".research");
});
