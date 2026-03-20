import Cl_mVendedores from "../models/Cl_mVendedores";
import Cl_mVentas from "../models/Cl_mVentas";

export default class Cl_vVentas{
    lblmenos100: HTMLLabelElement;
    lblmas100: HTMLLabelElement;
    lbltotVentas: HTMLLabelElement;
    lblMejVen: HTMLLabelElement;
    lblPromedioPeso: HTMLLabelElement;
    btProcesarVendedor: HTMLButtonElement;

    constructor(){
        this.lblmenos100 = document.getElementById(
            "body_lblmenos100",
        ) as HTMLLabelElement;
        this.lblmas100 = document.getElementById(
            "body_lblmas100",
        ) as HTMLLabelElement;
        this.lbltotVentas = document.getElementById(
            "body_lbltotVentas",
        ) as HTMLLabelElement;
        this.lblMejVen = document.getElementById(
            "body_lblMejVen",
        ) as HTMLLabelElement
        this.lblPromedioPeso = document.getElementById(
            "body_lblPromedioPeso",
        ) as HTMLLabelElement;
        this.btProcesarVendedor = document.getElementById(
            "body_btProcesarVendedor",
        ) as HTMLButtonElement;
    }

    reportar({ventas}: {ventas: Cl_mVentas}):void {
        this.lblmenos100!.innerHTML = `${ventas.menos100}`;
        this.lblmas100!.innerHTML = `${ventas.mas100}`;
        this.lbltotVentas!.innerHTML = `${ventas.totVentas}`;
        this.lblMejVen!.innerHTML = `${ventas.MejorVendedor}`;
        this.lblPromedioPeso!.innerHTML=`${ventas.promedioPeso}`
    }
}