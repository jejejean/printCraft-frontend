export interface Usuario {
  uid: string;
  nombres: string;
  correo: string;
  dni: string;
  telefono: string;
  ciudad: string;
  estado: 'activo' | 'inactivo';
  rol: 'cliente' | 'admin';
  password?: string; // Opcional para no exponerlo en la UI
  createdAt: Date;
  updatedAt: Date;
}
