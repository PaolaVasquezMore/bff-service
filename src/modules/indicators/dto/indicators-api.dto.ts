export interface IndItemApi {
    codigo: string;
    nombre: string; 
    unidad_medida: string;
    fecha: string;
    valor: number;

}

export interface IndAPIresponse{
    version: string;
    autor: string;
    fecha: string;
    [key: string]: IndItemApi | string;
}