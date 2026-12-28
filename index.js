/* ESERCIZIO 1

const nome = "Marco";
let eta = 44;
console.log("Nome:", nome, ", Età:" , eta);
console.log(eta);
console.log();
console.log(nome, eta);

//conferma maggiore Età

if (eta >= 18) {
    console.log(nome + " è maggiorenne")
}else {
    console.log(nome + " è minorenne")
}

//semplificato

const nome = "Marco";
let eta = 44;
if (eta >= 18) console.log(" Maggiorenne"); else console.log(" Minorenne")


//ESERCIZIO 2

let numero= -23;
if (numero > 0) {
    console.log ("Positivo");
} else if (numero==0) {
console.log ("Il numero è 0")
} else {
    console.log ("Il numero è negativo")
}
*/

// ESERCIZIO 3

/*let number = 876;
if (number % 2 == 0) {
    console.log ("il numero è pari");
} else {
    console.log ("il numero è dispari");
}
/*if (number % 72 == 0) {
    console.log ("il numero è divisibile per 72");
} else {
    console.log ("il numero non è divisibile per 72");
}*/


// ESERCIZIO 4

/*let eta = 22;
let iscrizioneeffettuata = true;
if (eta >= 18 && iscrizioneeffettuata == true) {
    console.log("puoi accedere");
} else {
    console.log ("non puoi accedere");
}*/

// ESERCIZIO 5 --> || se 1 delle opzioni è vera fa accedere, 
//&& fa accedere se tutte le opzioni sono vere

/*let isAmministratore = true;
let isModeratore = true;
let isOwner = true;

if (isAmministratore || isModeratore || isOwner) {
    console.log ("puoi accedere");
} else {
    console.log("non puoi accedere");
}*/

// ESERCIZIO 6

/*let corsoCompletato = false;
if(!corsoCompletato) {
    console.log ("Devi acnora completare il corso");
} else {
    console.log("Corso compleatto");
}*/

let isAdmin = true;
console.log(isAdmin);
console.log(!isAdmin);
