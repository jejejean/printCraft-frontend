export interface Producto {
  id: number;
  nombre: string;
  descripcion: string;
  precioBase: number;
  categoria: string;
  imagen?: string;
  coloresDisponibles: string[];
  tallasDisponibles: string[];
  stock: number;
  estado: 'Nuevo' | 'Stock OK' | 'Stock bajo';
  material?: string;
  fechaCreacion?: Date;
  activo: boolean;
}

export interface Categoria {
  nombre: string;
  value: string;
}

export interface Color {
  nombre: string;
  hexCode: string;
  selected?: boolean;
}

export interface Talla {
  nombre: string;
  selected?: boolean;
}
