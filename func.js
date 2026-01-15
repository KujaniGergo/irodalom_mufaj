/**
 * Függvény ami a cimsor tömb alapján kiírja a címsort
 * @param {{title: string, colspanIsTrue?: boolean}[]} fejLecLista //Címsor adatainak típusa
 * @param {HTMLTableRowElement} parent //Parent típusa
 * @returns {void}
 */
function cimSorKiiras(fejLecLista, parent){ //Címsor kiírása
    for(const x of fejLecLista){ //Lista bejárása
        /** @type {HTMLTableCellElement} */ //Cella típusa
        const fejlecCella = document.createElement('th') //Cella létrehozása
        parent.appendChild(fejlecCella) //Cella hozzáadása
        fejlecCella.innerText = x.title //Szöveg beállítása

        if(x.colspanIsTrue){ //Ha colspan kell
            fejlecCella.colSpan = 2 //Colspan beállítása
        }
    }
}




/**
 * Függvény ami ki rendereli a táblázatot
 * @param {IrodalomMufajok[]} adatTomb //Adattömb típusa
 * @param {HTMLTableSectionElement} tbody //Tbody típusa
 * @returns {void}
 */
function tabaKiiras(adatTomb, tbody){ //Tábla kiírása
    tbody.innerHTML = "" //Tartalom törlése

    for(const x of adatTomb){ //Tömb bejárása
        /** @type {HTMLTableRowElement} */ //Sor típusa
        const sor = document.createElement("tr") //Sor létrehozása
        tbody.appendChild(sor) //Sor hozzáadása
        
        cellaGeneralas(x.mufaj, sor) //Cella generálás
        cellaGeneralas(x.szerzo1, sor) //Cella generálás
        /** @type {HTMLTableCellElement} */ //Cella típusa
        const cell3 = cellaGeneralas(x.mu1, sor) //Cella generálás

        if(x.mu2){ //Ha van mu2
            cellaGeneralas(x.mu2, sor) //Cella generálás
        }
        else { //Ha nincs mu2
            cell3.colSpan = 2 //Colspan beállítása
        }
    }
}




/**
 * Függvény ami cellákat generál
 * @param {string} cellContent //Cella tartalom
 * @param {HTMLTableRowElement} parent //Parent típusa
 * @returns {HTMLTableCellElement}
 */
function cellaGeneralas(cellContent, parent){ //Cella generálás
    /** @type {HTMLTableCellElement} */ //Cella típusa
    const cella = document.createElement("td") //Cella létrehozása
    parent.appendChild(cella) //Cella hozzáadása
    cella.innerText = cellContent //Szöveg beállítása

    return cella //Cella visszaadása
}





/**
 * Függvény ami frissíti a kiválasztott elem állapotát
 * @param {HTMLInputElement} input //Input típusa
 * @returns {void}
 */
function selectFrissites(input){ //Select frissítése
    /** @type {HTMLDivElement} */ //Div típusa
    const jsSzekcio = document.getElementById("jssection") //Js section lekérése

    /** @type {HTMLDivElement} */ //Div típusa
    const htmlSzekcio = document.getElementById("htmlsection") //Html section lekérése

    if(input.value == "jssection"){ //Ha js section
        jsSzekcio.classList.remove("hide") //Osztály eltávolítása
        htmlSzekcio.classList.add("hide") //Osztály hozzáadása
    }
    else if(input.value == "htmlsection"){ //Ha html section
        jsSzekcio.classList.add("hide") //Osztály hozzáadása
        htmlSzekcio.classList.remove("hide") //Osztály eltávolítása
    }
}




/**
 * Függvény ami létrehozza a formot
 * @param {string} labelText //Label szöveg
 * @param {string} id //Id
 * @param {string} name //Név
 * @param {HTMLFormElement} form //Form típusa
 * @returns {void} 
 */
function formLetrehozas(labelText, id, name, form){ //Form létrehozása
    /** @type {HTMLDivElement} */ //Div típusa
    const adatDiv = document.createElement("div") //Div létrehozása
    form.appendChild(adatDiv) //Div hozzáadása

    /** @type {HTMLLabelElement} */ //Label típusa
    const label = document.createElement("label") //Label létrehozása
    label.htmlFor = id //Html for beállítása
    label.innerText = labelText //Szöveg beállítása
    adatDiv.appendChild(label) //Label hozzáadása
    adatDiv.appendChild(document.createElement("br")) //Sortörés hozzáadása

     /** @type {HTMLInputElement} */ //Input típusa
    const input = document.createElement("input") //Input létrehozása
    input.id = id //Id beállítása
    input.name = name //Név beállítása
    adatDiv.appendChild(input) //Input hozzáadása

    /** @type {HTMLDivElement} */ //Div típusa
    const error = document.createElement("div") //Div létrehozása
    error.classList.add("error") //Osztály hozzáadása
    adatDiv.appendChild(error) //Div hozzáadása
}




/**
 * Függvény ami legenerálja a formot
 * @param {HTMLDivElement} section //Section típusa
 * @returns {HTMLFormElement}
 */
function formGeneralas(section){ //Form generálása
    /** @type {HTMLFormElement} */ //Form típusa
    const jsForm = document.createElement("form") //Form létrehozása
    jsForm.id = "jsform" //Id megadása
    section.appendChild(jsForm) //Form hozzáadása

    /** @type {{label: string, id: string, name: string}[]} */ //Mezők típusa
    const formMezok = [ //Mezők létrehozása
        {
            label: "Műfaj hozzáadaás:", //Label szöveg
            id: "elso", //Id
            name: "mufaj" //Név
        },
        {
            label: "Szerző1 hozzáadaás:", //Label szöveg
            id: "masodik", //Id
            name: "szerzo", //Név
        },
        {
            label: "Szerző2 hozzáadaás:", //Label szöveg
            id: "harmadik", //Id
            name: "mu1", //Név
        },
        {
            label: "Mű2 hozzáadaás:", //Label szöveg
            id: "negyedik", //Id
            name: "mu2", //Név
        },
    ]

    for(const field of formMezok){ //Mezők bejárása
        formLetrehozas(field.label, field.id, field.name, jsForm) //Form létrehozása
    }

    /** @type {HTMLButtonElement} */ //Gomb típusa
    const formGomb = document.createElement("button") //Gomb létrehozása
    formGomb.innerText = "Adatok hozzásadáasa" //Szöveg beállítása
    jsForm.appendChild(formGomb) //Gomb hozzáadása

    return jsForm //Form visszaadása
}



/**
 * Függvény a sorok táblához fűzésére
 * @param {IrodalomMufajok} ujSor //Új sor típusa
 * @param {HTMLTableSectionElement} tableBody //Tbody típusa
 * @returns {void}
 */
function sorFuzes(ujSor, tableBody){ //Sor fűzés
    /** @type {HTMLTableRowElement} */ //Sor típusa
    const row = document.createElement("tr") //Sor létrehozása
    tableBody.appendChild(row) //Sor hozzáadása
    
    /** @type {HTMLTableCellElement} */ //Cella típusa
    const cell1 = cellaGeneralas(ujSor.mufaj, row) //Cella generálás
    cellaGeneralas(ujSor.szerzo1, row) //Cella generálás
    cellaGeneralas(ujSor.mu1, row) //Cella generálás

    if(ujSor.szerzo2 || ujSor.mu2){ //Ha van szerzo2 vagy mu2
        cell1.rowSpan = 2 //Rowspan beállítása

        /** @type {HTMLTableRowElement} */ //Sor típusa
        const ujSor2 = document.createElement("tr") //Sor létrehozása
        tableBody.appendChild(ujSor2) //Sor hozzáadása
        cellaGeneralas(ujSor.szerzo2, ujSor2) //Cella generálás
        if(ujSor.mu2){ //Ha van mu2
            cellaGeneralas(ujSor.mu2, ujSor2) //Cella generálás
        }
    }
}



/**
 * Függvény ami validálja a mezőket
 * @param {HTMLInputElement} input //Input típusa
 * @param {string} error //Hibaüzenet
 * @returns {boolean}
 */
function validateField(input, error){ //Mező validálás
    /** @type {boolean} */ //Valid típusa
    let valid = true //Alapból valid

    if(input.value == ""){ //Ha üres
        /** @type {HTMLDivElement} */ //Szülőelem típusa
        const szuloElem = input.parentElement //Szülőelem lekérése

        /**@type {HTMLDivElement} */ //Hibadiv típusa
        const errorDiv = szuloElem.querySelector(".error") //Hibadiv lekérése
        errorDiv.innerText = error //Hibaüzenet beállítása
        valid = false //Valid false
    }
    return valid //Valid visszaadása
}



/**
 * Függvény ami az összes mezőt validálja
 * @param {HTMLInputElement} inputMufaj //Műfaj input
 * @param {HTMLInputElement} inputSzerzoElso //Szerző input
 * @param {HTMLInputElement} inputMuElso //Mű input
 * @param {HTMLFormElement} form //Form típusa
 * @returns {boolean}
 */
function osszesMezoValidalas(inputMufaj, inputSzerzoElso, inputMuElso, form){ //Összes mező validálása
    /**@type {boolean} */ //Valid típusa
    let valid = true //Alapból valid

    /** @type {NodeList} */ //Hibalista típusa
    const errorDivLista = form.querySelectorAll(".error") //Hibalista lekérése
    for(const errorDiv of errorDivLista){ //Lista bejárása
        errorDiv.innerText = "" //Szöveg törlése
    }

    if(!validateField(inputMufaj, "Műfaj mező kitöltáse kötelező")){valid = false} //Műfaj validálás
    if(!validateField(inputSzerzoElso, "Szerző mező kitöltése kötelező")){valid = false} //Szerző validálás
    if(!validateField(inputMuElso, "Mű1 mező kitöltése kötelező")){valid = false} //Mű validálás

    return valid //Valid visszaadása
}