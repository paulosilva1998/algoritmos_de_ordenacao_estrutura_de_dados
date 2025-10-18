const insertionSort = vet => {
    for (let i = 0; i < vet.length-1; i++){
        let aux = vet[i+1]
        let j = i
        while (vet[j] > aux){
            vet[j+1] = vet[j]
            j--
        }

        vet[j+1] = aux
    }
    return vet
}
const ordenado = insertionSort([5,3,4,1,2])
console.log(ordenado)