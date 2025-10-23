import { Atendimento } from "./atendimento.js";
export class Diaria extends Atendimento {
    alterarID(nID) {
        if (nID < 0) {
            return console.log("id invalido");
        }
        return this.id = nID;
    }
}
//# sourceMappingURL=diaria.js.map