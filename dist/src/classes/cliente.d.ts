import type { Saldo } from "../interfaces/saldo.js";
import { Pessoa } from "./pessoa.js";
export declare class Cliente extends Pessoa implements Saldo {
    private _saldo;
    get saldo(): number;
    depositar(valor: number): void;
    sacar(valor: number): void;
}
//# sourceMappingURL=cliente.d.ts.map