export interface Pedido {
  id: number;
  numeroPedido: string;
  cliente: Cliente;
  producto: ProductoPedido;
  precioTotal: number;
  estado: EstadoPedido;
  fechaPedido: Date;
  fechaActualizacion?: Date;
  resumenEconomico: ResumenEconomico;
  seguimiento: EventoSeguimiento[];
}

export interface Cliente {
  id: number;
  nombre: string;
  email: string;
  telefono: string;
  ciudad: string;
  dni?: string;
  avatar?: string;
  iniciales?: string;
  colorAvatar?: string;
}

export interface ProductoPedido {
  id: number;
  nombre: string;
  categoria: string;
  imagen?: string;
  color: string;
  colorHex: string;
  talla: string;
  cantidad: number;
  zonaImpresion: string;
  disenoCliente?: string;
  precioBase: number;
}

export interface ResumenEconomico {
  precioBase: number;
  personalizacion: number;
  envio: number;
  total: number;
}

export interface EventoSeguimiento {
  estado: string;
  descripcion: string;
  fecha?: Date;
  activo: boolean;
  completado: boolean;
}

export type EstadoPedido = 'Pendiente' | 'En impresión' | 'Enviado' | 'Entregado' | 'Cancelado';

export interface EstadisticaPedidos {
  pendientes: number;
  enImpresion: number;
  enviados: number;
  entregados: number;
  ingresosMes: number;
}

export interface EstadoOption {
  label: string;
  value: EstadoPedido;
  icon: string;
}
