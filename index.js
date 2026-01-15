/** @type {IrodalomMufajok[]} */ //Adattömb elemeinek típusa

/** @type {{title: string, colspanIsTrue?: boolean}[]} */ //Címsor adatainak típusa
const fejLec = [
    {
        title: "Műfaj" //Műfaj adatai
    },

    {
        title: "Szerző" //Szerző adatai
    },

    {
        title: "Mű" //Mű adatai
    },
]

/** @typedef {{mufaj: string, szerzo1: string, mu1: string, szerzo2?: string, mu2?:string}} IrodalomMufajok */
const adatTomb = [ //Adattomb létrehozása
    {
        mufaj: "létértelmező vers", //Műfaj adatai
        szerzo1: "Kosztolányi Dezső", //Szerző adatai
        mu1: "Boldog, Szomorú dal", //Mű adatai
        mu2: "Hajnali részegség", //Mű adatai
    },

    {
        mufaj: "kisregény", //Műfaj adatai
        szerzo1: "Thomas Mann", //Szerző adatai
        mu1: "Tonio Kröger", //Mű adatai
        mu2: "Mario és a varázsló" //Mű adatai
    },

    {
        mufaj: "kisregény", //Műfaj adatai
        szerzo1: "Franz Kafka", //Szerző adatai
        mu1: "Az átváltozás", //Mű adatai
    },

    {
        mufaj: "regény", //Műfaj adatai
        szerzo1: "Móricz Zsigmond", //Szerző adatai
        mu1: "Úri muri", //Mű adatai
    },

    {
        mufaj: "regény", //Műfaj adatai
        szerzo1: "Wass Albert", //Szerző adatai
        mu1: "Adjátok vissza a hegyeimet", //Mű adatai
    },
]



/** @type {HTMLDivElement} */ //Js section div
const jsSectionDiv = document.createElement("div"); //divet készít
jsSectionDiv.id = "jssection"; //Id megadása
jsSectionDiv.classList.add("hide") //Osztály megadása
document.body.appendChild(jsSectionDiv) //div hozzáadása

/** @type {HTMLTableElement} */ //Table típusa
const table = document.createElement("table"); //Tábla létrehozása
jsSectionDiv.appendChild(table); //Tábla hozzáadása

/** @type {HTMLTableSectionElement} */ //Thead típusa
const tableHead = document.createElement("thead"); //Címsor létrehozása
table.appendChild(tableHead); //Címsor hozzáadása

/** @type {HTMLTableSectionElement} */ //Tbody típusa
const tableBody = document.createElement("tbody"); //Tábla törzs létrehozása
tableBody.id = "jstbody" //Id megadása
table.appendChild(tableBody); //Tábla törzs hozzáadása

/** @type {HTMLTableRowElement} */ //Sor típusa
const headRow = document.createElement("tr"); //Sor létrehozása
tableHead.appendChild(headRow); //Sor hozzáadása

cimSorKiiras(fejLec, headRow) //Függvény meghívása
tabaKiiras(adatTomb, tableBody) //Függvény meghívása

/** @type {HTMLFormElement} */ //Form típusa
const jsForm = formGeneralas(jsSectionDiv) //Függvény meghívása

/** @type {HTMLSelectElement} */ //Select típusa
const select = document.getElementById("tableselector") //Select lekérése
selectFrissites(select) //Függvény meghívása

select.addEventListener("change", function(e){ //Eseménykezelő
    /** @type {HTMLSelectElement} */ //Target típusa
    const target = e.target //Target
    selectFrissites(target) //Függvény meghívása
})

/** @type {HTMLFormElement} */ //Form típusa
const htmlForm = document.getElementById("htmlform") //Form lekérése

htmlForm.addEventListener("submit", function(e){ //Eseménykezelő
    e.preventDefault() //Hogy ne fusson alapból
    
    /** @type {HTMLFormElement} */ //Target típusa
    const target = e.target //Target

    /** @type {HTMLInputElement} */ //Input típusa
    const inputMufaj = target.querySelector("#elso") //Mező létrehozása

    /** @type {HTMLInputElement} */ //Input típusa
    const inputSzerzoElso = target.querySelector("#masodik") //Mező létrehozása

    /**@type {HTMLInputElement} */ //Input típusa
    const inputMuElso = target.querySelector("#harmadik") //Mező létrehozása

    /** @type {HTMLInputElement} */ //Input típusa
    const inputSzerzoMasodik = target.querySelector("#negyedik") //Mező létrehozása
    
    /** @type {HTMLInputElement} */ //Input típusa
    const inputMuMasodik = target.querySelector("#otodik") //Mező létrehozása

    if(osszesMezoValidalas(inputMufaj, inputSzerzoElso, inputMuElso, target)){ //Ha valid
        /** @type {string} */ //Value típusa
        const mufajValue = inputMufaj.value //Value megadása
        
        /** @type {string} */ //Value típusa
        const szerzoElsoValue = inputSzerzoElso.value //Value megadása
        
        /** @type {string} */ //Value típusa
        const muElsoValue = inputMuElso.value //Value megadása
        
        /** @type {string} */ //Value típusa
        const szerzoMasodikValue = inputSzerzoMasodik.value //Value megadása
        
        /** @type {string} */ //Value típusa
        const muMasodikValue = inputMuMasodik.value //Value megadása

        /**@type {IrodalomMufajok}*/ //Objektum típusa
        const newObj = {} //Új objektum deklarálás
        newObj.mufaj = mufajValue //Az objektum elemei
        newObj.szerzo1 = szerzoElsoValue //Az objektum elemei
        newObj.mu1 = muElsoValue //Az objektum elemei
        newObj.szerzo2 = szerzoMasodikValue //Az objektum elemei
        newObj.mu2 = muMasodikValue //Az objektum elemei

        /** @type {HTMLTableSectionElement} */ //Tbody típusa
        const htmlTbody = document.getElementById("htmltbody") //Tbody lekérése

        sorFuzes(newObj, htmlTbody) //Függvény meghívása
        target.reset() //Form reset
    }
})

jsForm.addEventListener("submit", function(e){ //Eseménykezelő
    e.preventDefault() //Hogy ne fusson alapból

    /** @type {HTMLFormElement} */ //Target típusa
    const target = e.target //Target

    /** @type {HTMLInputElement} */ //Input típusa
    const inputMufaj = target.querySelector("#elso") //Mező létrehozása

    /** @type {HTMLInputElement} */ //Input típusa
    const inputSzerzoElso = target.querySelector("#masodik") //Mező létrehozása

    /** @type {HTMLInputElement} */ //Input típusa
    const inputMuElso = target.querySelector("#harmadik") //Mező létrehozása

    /** @type {HTMLInputElement} */ //Input típusa
    const inputMuMasodik = target.querySelector("#negyedik") //Mező létrehozása

    if(osszesMezoValidalas(inputMufaj, inputSzerzoElso, inputMuElso, target)){ //Ha valid
        /** @type {string} */ //Value típusa
        const mufajValue = inputMufaj.value //Value megadása
        
        /** @type {string} */ //Value típusa
        const szerzoElsoValue = inputSzerzoElso.value //Value megadása
        
        /** @type {string} */ //Value típusa
        const muElsoValue = inputMuElso.value //Value megadása
        
        /** @type {string} */ //Value típusa
        const muMasodikValue = inputMuMasodik.value //Value megadása

        /** @type {IrodalomMufajok} */ //Objektum típusa
        const newObj = {} //Új objektum deklarálás
        newObj.mufaj = mufajValue //Az objektum elemei
        newObj.szerzo1 = szerzoElsoValue //Az objektum elemei
        newObj.mu1 = muElsoValue //Az objektum elemei
        newObj.mu2 = muMasodikValue //Az objektum elemei
        adatTomb.push(newObj) //Objektum hozzáadása
        
        /** @type {HTMLTableSectionElement} */ //Tbody típusa
        const jsTbody = document.getElementById("jstbody") //Tbody lekérése

        tabaKiiras(adatTomb, jsTbody) //Függvény meghívása
        target.reset() //Form reset
    }
})