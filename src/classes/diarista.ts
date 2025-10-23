import type { Saldo } from "../interfaces/saldo.js";
import { Pessoa } from "./pessoa.js";

export class Diarista extends Pessoa implements Saldo{
    private _saldo = 0

    get saldo(){
        return this._saldo;
    }

    /* set saldo(valor: number){
       this._saldo = valor;
    } */

    constructor(
        nome: string,
        telefone: number,
        endereco: string,
        public codigo: number
    ) {
        super(nome,telefone,endereco);
    }

    depositar(valor: number): void {
        this._saldo = this.saldo + valor;
    }

    sacar(valor: number): void {
        if(this.saldo < valor){
            return console.log(`saldo insuficiente voce tem depositado em conta o valor de R$: ${this.saldo}`)
        }
        this._saldo = this.saldo - valor
            
    }

}