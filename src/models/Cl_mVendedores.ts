export default class Cl_mVendedores{
    private _nombre: string= "";
    private _montVentas: number= 0;
    private _peso: number= 0;

    constructor(
        {nombre, montVentas, peso}: {nombre: string; montVentas: number; peso: number} = {
          nombre:"",
          montVentas:0,
          peso: 0,
        }
    ){
        this._nombre = nombre;
        this._montVentas = montVentas;
        this._peso = peso;
    }
    set nombre(nombre: string){
        this._nombre = nombre;
    }
    get nombre(): string {
        return this._nombre;
    }
    set montVentas(montVentas: number){
        this._montVentas = +montVentas;
    }
    get montVentas(): number {
        return this._montVentas;
    }
    set peso(peso:number){
        this._peso = +peso;
    }
    get peso(): number {
        return this._peso;
    }
}