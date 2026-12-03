export interface IndClientedto{
    codigo: string;
    nombre: string;
    unidad: string;
    categoria: string;
    valor: number;
    formato_valor: string;
    fecha: string;

}

export interface IndClienteResponse{
    datos: IndClientedto[];
    degradado: boolean;
    mensaje?: string;
    actualizadoEn: string;
}