/* ESTE ARCHIVO .JS SIRVE PARA LEER LOS ARCHIVOS .JSON E INFORMACIÓN */

//Lee el archivo pylint.json y devuelve un array con todo el contenido, contiene convenciones, errores y avisos
export async function readReport(modificador){
    const response = await fetch(modificador+"../docs/pylint/pylint.json");
    return await response.json();
}

//Lee el archivo radon_raw.json y devuelve un array con todo el contenido, contiene info numérica general
export async function readRaw(modificador){
    const response = await fetch(modificador+"../docs/pylint/radon_raw.json");
    return await response.json();
}

//Lee el archivo radon_cc.json y devuelve un array con todo el contenido, contiene info de complejidad y numérica de las funciones del archivo
export async function readCC(modificador){
    const response = await fetch(modificador+"../docs/pylint/radon_cc.json");
    return await response.json();
}