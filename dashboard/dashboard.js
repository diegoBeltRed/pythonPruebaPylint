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

data.readRadon("").then(datos => {

    let data = Object.values(datos);

    for(let i of data){
        for(let func of i){
            console.log(func);
            const div = document.createElement("div");

            div.innerHTML = `
                <p>${func.name}</p>
                <p>${func.rank}</p>
                <p>Complexity: ${func.complexity}</p>
            `;

            document.getElementById("frameFuncInfo").appendChild(div);
        }
    }

});

