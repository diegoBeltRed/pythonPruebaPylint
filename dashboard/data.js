/* ESTE ARCHIVO .JS SIRVE PARA LEER LOS ARCHIVOS .JSON E INFORMACIÓN */

//Lee el archivo report.json y devuelve un array con todo el contenido, contiene convenciones, errores y avisos
export async function readReport(modificador){
    const response = await fetch(modificador+"../docs/pylint/report.json");
    return await response.json();
}

//Lee el archivo raw.json y devuelve un array con todo el contenido, contiene info numérica general
export async function readRaw(modificador){
    const response = await fetch(modificador+"../docs/pylint/raw.json");
    return await response.json();
}

//Lee el archivo radon.json y devuelve un array con todo el contenido, contiene info de complejidad y numérica de las funciones del archivo
export async function readRadon(modificador){
    const response = await fetch(modificador+"../docs/pylint/radon.json");
    return await response.json();
}