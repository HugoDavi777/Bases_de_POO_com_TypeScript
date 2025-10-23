import { Pessoa } from "./pessoa.js";
export class Cliente extends Pessoa {
    _saldo = 0;
    get saldo() {
        return this._saldo;
    }
    depositar(valor) {
        this._saldo = this.saldo + valor;
    }
    sacar(valor) {
        if (this.saldo < valor) {
            return console.log(`saldo insuficiente voce tem depositado em conta o valor de R${this.saldo}`);
        }
        this._saldo = this.saldo - valor * 1.1;
    }
}
//# sourceMappingURL=cliente.js.map