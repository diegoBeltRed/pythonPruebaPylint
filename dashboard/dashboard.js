import * as data from "./data.js"


//Lee de report.json y plasma las convenciones, avisos y errores
data.readReport("").then(datos => {
    let conventions = 0, warnings = 0, errors = 0;
    for(let i of datos){
        if(i.type === "convention") conventions+=1;
        else if (i.type === "warning") warnings+=1;
        else if (i.type === "error") errors+=1;
    }
    document.getElementById("conventions").textContent = conventions;
    document.getElementById("warnings").textContent = warnings;
    document.getElementById("errors").textContent = errors;
});

data.readRaw("").then(datos => {
    let programa = Object.values(datos)[0];
    let nombre = Object.keys(datos)[0];

    document.getElementById("title").textContent = nombre;
    
    document.getElementById("LOC").textContent = programa.loc;
    document.getElementById("SLOC").textContent = programa.sloc;
    document.getElementById("LLOC").textContent = programa.lloc;

});

data.readCC("").then(datos => {
    const contenedor = document.getElementById("frameFuncInfo");
    contenedor.innerHTML = "";

    //Se insertan todas las funciones para ordenarlas por complejidad
    let funciones = [];

    for(let [archivo, lista] of Object.entries(datos)){
        for(let func of lista){
            if(func.type === "class") continue; //Queremos las funciones y métodos, no las clases
            func.archivo = archivo;
            funciones.push(func);
        }
    }


    for(let func of funciones.sort((a,b) => b.complexity - a.complexity).slice(0, 6)){

        const div = document.createElement("div");
        div.className = "funcCard";

        div.innerHTML = `
            <p class="funcFile">${func.archivo}</p>
            <p class="funcName">${func.name}</p>
            <p class="funcRank rank-${func.rank}">${func.rank}</p>
            <p class="funcComplex">Complexity: ${func.complexity}</p>
        `;

        contenedor.appendChild(div);

    }
});

