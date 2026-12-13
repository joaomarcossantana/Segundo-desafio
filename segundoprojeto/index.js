// Calculador de partidas Rankeadas

let vitorias = 10
let derrotas = 5
let rank = " "


for (let i= 1; i <= 35; i++){
    let resultado = Math.random()<0.5 ? 1 : -1
    

    if (resultado === 1){
        vitorias++
       console.log("O heroi ganhou uma Vitoria!")
       }
       else {
        derrotas++
         console.log("O heroi ganhou uma Derrota!")
       }


       
}


let PontosDeRank = subtracao(vitorias, derrotas)

if (PontosDeRank <= 10){
    rank = "Ferro"}

    else if (PontosDeRank <= 20 ){
        rank = "Bronze"}

        else if (PontosDeRank <= 30){
            rank = "Prata"}         

            else if (PontosDeRank <= 40){
                rank = "Ouro"}

                else if (PontosDeRank <= 50){
                    rank = "diamante"}   

                    else if (PontosDeRank <= 60){
                        rank = "Lendario"}

                        else if (PontosDeRank <= 70){
                            rank = "Imortal"}


console.log("O heroi tem saldo de " +PontosDeRank+ " vitorias e esta no nível de " + rank)





function subtracao(NumeroDeVitorias, NumeroDeDerrotas){
    let somatorio = NumeroDeVitorias - NumeroDeDerrotas
        return somatorio
     }

