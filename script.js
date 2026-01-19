/*
REGOLE
- Tutte le risposte devono essere scritte in JavaScript
- Se sei in difficoltà puoi chiedere aiuto a un Teaching Assistant
- Puoi usare Google / StackOverflow ma solo quanto ritieni di aver bisogno di qualcosa che non è stato spiegato a lezione
- Puoi testare il tuo codice in un file separato, o de-commentando un esercizio alla volta
- Per farlo puoi utilizzare il terminale Bash, quello di VSCode o quello del tuo sistema operativo (se utilizzi macOS o Linux)
*/

/* ESERCIZIO 1
 Elenca e descrivi i principali datatype in JavaScript. Prova a spiegarli come se volessi farli comprendere a un bambino.
*/

/*
let string= Biscotti  sequenza di caratteri 
let number= 32 equivale ad un numero intero o decimale
let boolean= true da una risposta compresa solo tra true o false 
let undefined = undefined   indica una variabile a cui non è stato assegnato un valore
null = null indica una variabile volutamente vuota, come se svuotassimo una ciotola da tutti gli ingredienti */

/* ESERCIZIO 2
 Descrivi cos'è un oggetto in JavaScript, con parole tue.
*/

/*Un oggetto in JavaScript è come una lista di coppie chiave-valore, usata per raggruppare dati associati a quella stessa lista esempio:

let utente = {
  nome: "Dario",       
  eta: 36,             
  è registrato: true,} */

/* ESERCIZIO 3
 Scrivi il codice necessario ad effettuare un addizione (una somma) dei numeri 12 e 20.
*/

function esercizio3() { 
let num1=12
let num2=20
let somma = num1 + num2
let result = document.getElementById("somma")
result.innerText = "la somma dei numeri 12 + 20 =" + somma }

/* ESERCIZIO 4
 Crea una variable di nome "x" e assegna ad essa il numero 12.
*/

let x = 12
function esercizio4() {
let contenitore = document.getElementById("ics")
contenitore.innerHTML = "la variabile X ha valore = " + x}

/* ESERCIZIO 5
 Crea una variable chiamata "name" e assegna ad essa il tuo nome, sotto forma di stringa.
*/

function esercizio5() {
let nome = "Dario Catalano"
let text = document.getElementById("nome")
text.innerHTML = "la variabile name è definita con il mio nome = " + nome}

/* ESERCIZIO 6
 Esegui una sottrazione tra i numeri 4 e la variable "x" appena dichiarata (che contiene il numero 12).
*/

function esercizio6() {
let num3 = 4
let sottrazione = num3 - x
let variabile = document.getElementById("sei")
variabile.innerHTML = "la sottrazione tra 4 e x è = " + sottrazione}

/* ESERCIZIO 7
 Crea due variabili: "name1" e "name2". Assegna a name1 la stringa "john", e assegna a name2 la stringa "John" (con la J maiuscola!).
 Verifica che name1 sia diversa da name2 (suggerimento: è la stessa cosa di verificare che la loro uguaglianza sia falsa).
 Infine, verifica che la loro uguaglianza diventi true se entrambe vengono trasformate in lowercase (senza cambiare il valore di name2!).
 NON HAI BISOGNO DI UN BLOCCO IF/ELSE. E' sufficiente utilizzare console.log().
*/
function esercizio7() {
let name1 = 'dario'
let name2 = 'Dario'
let lower = name2.toLowerCase()
let diversi = document.getElementById("diversi")
let uguali = document.getElementById("uguali")

let uguaglianza = name1 !=name2
diversi.innerHTML = "i due valori sono diversi?" + uguaglianza

let ugualianza2 = name1 === lower
uguali.innerHTML= "trasformando i due valori, ora risultano uguali?" + ugualianza2
}
