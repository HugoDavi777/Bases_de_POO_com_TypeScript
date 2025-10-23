import type { Saldo } from "../interfaces/saldo.js";
import { Pessoa } from "./pessoa.js";
export declare class Diarista extends Pessoa implements Saldo {
    codigo: number;
    private _saldo;
    get saldo(): number;
    constructor(nome: string, telefone: number, endereco: string, codigo: number);
    depositar(valor: number): void;
    sacar(valor: number): void;
}
//# sourceMappingURL=diarista.d.ts.map