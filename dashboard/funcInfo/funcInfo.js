import { readCC } from "../data.js";

const frame = document.getElementById("frame");

readCC("../").then(datos =>{

    let funciones = [];

    for(let [archivo, lista] of Object.entries(datos)){
        for(let func of lista){
            if(func.type === "class") continue; //Queremos las funciones y métodos, no las clases
            func.archivo = archivo;
            funciones.push(func);
        }
    }

    for(let func of funciones){
        const div = document.createElement("div");

        if(func.type === "method"){
            div.classList.add("method");
        }
        else if (func.type === "function"){
            div.classList.add("function");
        }

        div.innerHTML = `
            <p>Type: ${func.type}</p>
            <p>Name: ${func.name}</p>
            <p>Line: ${func.lineno}</p>
            <p>Complexity: ${func.complexity}</p>
            <p>Rank: <span class="rank-${func.rank}">${func.rank}</span></p>
        `;

        frame.appendChild(div);
    }
});