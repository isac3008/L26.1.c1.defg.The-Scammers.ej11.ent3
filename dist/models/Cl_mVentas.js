export default class Cl_mVentas {
    _men100 = 0;
    _may100 = 0;
    _acmVentas = 0;
    _mayMontoVenta = 0;
    _mejorVendedor = "";
    _acmPeso = 0;
    _cntVendedores = 0;
    procesarVendendor(vendedores) {
        this._acmPeso += vendedores.peso;
        this._cntVendedores++;
        if (vendedores.montVentas <= 100)
            this._men100++;
        if (vendedores.montVentas > 100)
            this._may100++;
        this._acmVentas += vendedores.montVentas;
        if (vendedores.montVentas > this._mayMontoVenta) {
            this._mayMontoVenta = vendedores.montVentas;
            this._mejorVendedor = vendedores.nombre;
        }
    }
    get menos100() {
        return this._men100;
    }
    get mas100() {
        return this._may100;
    }
    get totVentas() {
        return this._acmVentas;
    }
    get MejorVendedor() {
        return this._mejorVendedor;
    }
    get promedioPeso() {
        return this._acmPeso / this._cntVendedores;
    }
}
//# sourceMappingURL=Cl_mVentas.js.map