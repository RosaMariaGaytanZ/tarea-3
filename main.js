let frutas = ['mango', 'sandia', 'kiwi', 'manzana', 'mango', 'melon', 'papaya'];
console.log(('Total de frutas '), frutas.length); 

const contarFrutas ={};
for (let indice = 0; indice < frutas.length; indice++ ){
    let fruta = frutas[indice];

    /*{
    console.log((indice+1),' ', frutas[indice])
}*/

   if(contarFrutas[fruta]){
        contarFrutas[fruta]++;
    }else{
        contarFrutas[fruta] = 1;
    }
}
console.log(contarFrutas)

const contarFruta = []

let indice2 = 0;

while (indice2 < frutas.length){ 
    let fruta2 = frutas[indice2];

    if (contarFruta[fruta2]){
        contarFruta[fruta2]++;
    }else {
        contarFruta[fruta2] = 1
    }

    indice2++;
}

console.log(contarFruta);