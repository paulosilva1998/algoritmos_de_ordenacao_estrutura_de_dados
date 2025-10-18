const selectionSort = vet => {
    let idx = 0
    for (let j = 0; j < vet.length -1; j++){
        idx = j
        for(let i = j + 1; i < vet.length; i++){
            if (vet[i] < vet[idx]) {
                idx = i
            }
        }
        if (idx !== j) {
            aux = vet[j]
            vet[j] = vet[idx]
            vet[idx] = aux
        }
    }
    return vet
}
const ordenado = selectionSort([5,3,4,1,2])
console.log(ordenado)