export default class Cl_vVentas {
    lblmenos100;
    lblmas100;
    lbltotVentas;
    lblMejVen;
    lblPromedioPeso;
    btProcesarVendedor;
    constructor() {
        this.lblmenos100 = document.getElementById("body_lblmenos100");
        this.lblmas100 = document.getElementById("body_lblmas100");
        this.lbltotVentas = document.getElementById("body_lbltotVentas");
        this.lblMejVen = document.getElementById("body_lblMejVen");
        this.lblPromedioPeso = document.getElementById("body_lblPromedioPeso");
        this.btProcesarVendedor = document.getElementById("body_btProcesarVendedor");
    }
    reportar({ ventas }) {
        this.lblmenos100.innerHTML = `${ventas.menos100}`;
        this.lblmas100.innerHTML = `${ventas.mas100}`;
        this.lbltotVentas.innerHTML = `${ventas.totVentas}`;
        this.lblMejVen.innerHTML = `${ventas.MejorVendedor}`;
        this.lblPromedioPeso.innerHTML = `${ventas.promedioPeso}`;
    }
}
//# sourceMappingURL=Cl_vVentas.js.map