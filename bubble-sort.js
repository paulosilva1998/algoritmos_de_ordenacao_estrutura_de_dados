// Bubble Sort
const bubbleSort = vet => {
    let ultimo = vet.length - 1
    let ocorreuTroca
    do {
        ocorreuTroca = false
        for (let i = 0; i < ultimo; i++) {
            if (vet[i] > vet[i+1]){
                vet[i] += vet[i+1]
                vet[i+1] = vet[i] - vet[i+1]
                vet[i] = vet[i] - vet[i+1]
                ocorreuTroca = true
                
            }
        }
        ultimo--
    }while(ocorreuTroca)
    return vet   
}
const ordenado = bubbleSort([5,3,4,1,2])
console.log(ordenado)