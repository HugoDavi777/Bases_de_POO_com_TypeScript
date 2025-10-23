import { Pessoa } from "./pessoa.js";
export class Diarista extends Pessoa {
    codigo;
    _saldo = 0;
    get saldo() {
        return this._saldo;
    }
    /* set saldo(valor: number){
       this._saldo = valor;
    } */
    constructor(nome, telefone, endereco, codigo) {
        super(nome, telefone, endereco);
        this.codigo = codigo;
    }
    depositar(valor) {
        this._saldo = this.saldo + valor;
    }
    sacar(valor) {
        if (this.saldo < valor) {
            return console.log(`saldo insuficiente voce tem depositado em conta o valor de R$: ${this.saldo}`);
        }
        this._saldo = this.saldo - valor;
    }
}
//# sourceMappingURL=diarista.js.map