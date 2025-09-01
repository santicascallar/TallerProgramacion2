import fs from "fs"

const array = [2,10,"a",4,"b",6,"d",true,"e",9,1,"z",12,"r", "c", false];
const condicion = "number";

async function filtrarArray(array, condicion){
    let data = null;
    if(condicion === "number" || condicion === "string" || condicion === "boolean"){
    const arrayOrdenado = array.filter((elemento) => typeof elemento === condicion);
        arrayOrdenado.sort(function (a, b) {
            return a - b;
        });

    
    await fs.promises.writeFile("array.txt", arrayOrdenado.toString())
    data = await fs.promises.readFile("array.txt", "utf8")
    }else{
        console.log("error");
    }
    return data
}

const resultado = await filtrarArray(array, condicion);

console.log(resultado);