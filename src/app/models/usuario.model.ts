export interface Usuario {
  id: number;
  nombres: string;
  email: string;
  dni: string;
  telefono: string;
  ciudad: string;
  estado: 'Activo' | 'Inactivo';
  rol: 'Cliente' | 'Administrador';
  avatar?: string;
  iniciales?: string;
  colorAvatar?: string;
}
