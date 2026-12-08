import { readReport } from "../data.js";

const frame = document.getElementById("frame");

readReport("../").then(datos => {
    for(let i of datos){
        const div = document.createElement("div");

        if(i.type === "convention"){
            div.classList.add("convention");
        }
        else if(i.type === "error"){
            div.classList.add("error");
        }
        else if(i.type === "warning"){
            div.classList.add("warning");
        }
        else if(i.type === "refactor"){
            div.classList.add("refactor");
        }

        div.innerHTML = `
            <p>Type: ${i.type}</p>
            <p>Object: ${
                i.obj === "" ? "none" : i.obj
            }</p>
            <p>Line: ${i.line}</p>
            <p>Message: ${i.message}</p>
        `;

        frame.appendChild(div);
        
    }
});