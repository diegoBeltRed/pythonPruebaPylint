import * as data from "./data.js"


let datosReport = await data.readReport("");

//Lógica de convenciones, errores, warnings

let conventions = 0, warnings = 0, errors = 0;
for(let i of datosReport){
    if(i.type === "convention") conventions+=1;
    else if (i.type === "warning") warnings+=1;
    else if (i.type === "error") errors+=1;
}
document.getElementById("conventions").textContent = conventions;
document.getElementById("warnings").textContent = warnings;
document.getElementById("errors").textContent = errors;


let datosRaw = await data.readRaw("");

//Lógica de lectura de LOC, SLOC y LLOC

let loc = 0; let sloc = 0; let lloc = 0;
for(const [key, value] of Object.entries(datosRaw)){
        
    //El título es el directorio de donde está el proyecto python
    document.getElementById("title").textContent = key.split("/")[0]+" Dashboard";

    //Se van sumando las líneas de código de todos los archivos
    loc += value.loc;
    sloc += value.sloc;
    lloc += value.lloc;
}
document.getElementById("LOC").textContent = loc;
document.getElementById("SLOC").textContent = sloc;
document.getElementById("LLOC").textContent = lloc;

//Crear archivo histórico 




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

