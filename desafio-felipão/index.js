let Heroi = "Link"
let XpSlime = 1
let PontosDeVidaSlime = 10
let AtaqueHeroi = 2
let XpHeroi = 1000
let Nivel = " "

for (let  i = 9; i >= 0; i-=2 ) {
    PontosDeVidaSlime = PontosDeVidaSlime - AtaqueHeroi

console.log("Sofreu " + AtaqueHeroi + " De Dano; Vida do Slime = " + PontosDeVidaSlime)}

if (PontosDeVidaSlime <= 0) {
    XpHeroi += XpSlime;
    console.log (PontosDeVidaSlime + " Vida do Slime Chegou a Zero, " + Heroi+ " recebeu Xp = " + XpSlime)
    console.log ("Xp Herói: " + XpHeroi)
}




if (XpHeroi >= 1000) {
    Nivel = "Ferro."}
    
    else if(XpHeroi <= 1001 && XpHeroi >= 2000) {
        Nivel = "Bronze."
    }
    else if(XpHeroi <= 2001 && XpHeroi >= 3000) {
        Nivel = "Prata."
    
    


}
console.log("Congratulations! Heroi " + Heroi + ", acabou de subir para o Nivel " + Nivel) 