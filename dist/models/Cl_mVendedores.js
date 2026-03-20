export default class Cl_mVendedores {
    _nombre = "";
    _montVentas = 0;
    _peso = 0;
    constructor({ nombre, montVentas, peso } = {
        nombre: "",
        montVentas: 0,
        peso: 0,
    }) {
        this._nombre = nombre;
        this._montVentas = montVentas;
        this._peso = peso;
    }
    set nombre(nombre) {
        this._nombre = nombre;
    }
    get nombre() {
        return this._nombre;
    }
    set montVentas(montVentas) {
        this._montVentas = +montVentas;
    }
    get montVentas() {
        return this._montVentas;
    }
    set peso(peso) {
        this._peso = +peso;
    }
    get peso() {
        return this._peso;
    }
}
//# sourceMappingURL=Cl_mVendedores.js.map