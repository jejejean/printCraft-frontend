export interface Usuario {
  uid: string;
  nombres: string;
  correo: string;
  dni: string;
  telefono: string;
  ciudad: string;
  estado: 'activo' | 'inactivo';
  rol: 'cliente' | 'admin';
  createdAt: Date;
  updatedAt: Date;
}
