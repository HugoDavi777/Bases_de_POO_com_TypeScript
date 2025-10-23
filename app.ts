import { Atendimento } from "./src/classes/atendimento.js";
import { Cliente } from "./src/classes/cliente.js";
import { Diaria } from "./src/classes/diaria.js";
import { Diarista } from "./src/classes/diarista.js";
import type { Saldo } from "./src/interfaces/saldo.js";
import { Externo } from "./src/namespace/cliente.js";

let diarista = new Diarista("tiago", 36545481, "tv. da barra",7);
let cliente = new Cliente("tiago", 36545481, "tv. da barra");
let clienteExterno = new Externo.Cliente()
let diaria = new Diaria(2,"23/04/2005",85)
clienteExterno.altorização = true

/* cliente.profição = "carpinteiro"

diarista.atendimento("duda") */


/* console.log (diaria); 
diaria.alterarID(-4)
console.log (diaria);  */

function realizarDeposito (pessoa: Saldo, valor: number){
    pessoa.depositar(valor)
}

function realizarSaque (pessoa: Saldo, valor: number){
    pessoa.sacar(valor)
}

/* diarista.saldo =32 */
realizarDeposito(diarista,50)
realizarSaque(diarista,20)

console.log(diarista);
console.log(cliente);
console.log(clienteExterno);