import { Injectable, inject } from '@angular/core';
import { 
  Firestore, 
  collection, 
  collectionData, 
  doc, 
  addDoc, 
  updateDoc, 
  deleteDoc,
  docData,
  query,
  where,
  serverTimestamp
} from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Usuario } from '../models/usuario.model';
import { PasswordUtils } from '../@utils/password.utils';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {
  private firestore = inject(Firestore);
  private usuariosCollection = collection(this.firestore, 'Users');

  constructor() { }

  /**
   * Obtener todos los usuarios
   */
  getUsuarios(): Observable<Usuario[]> {
    return collectionData(this.usuariosCollection, { idField: 'uid' }).pipe(
      map((usuarios: any[]) => usuarios.map(usuario => ({
        ...usuario,
        createdAt: usuario.createdAt?.toDate(),
        updatedAt: usuario.updatedAt?.toDate()
      })))
    );
  }

  /**
   * Obtener un usuario por ID
   */
  getUsuario(uid: string): Observable<Usuario> {
    const usuarioDoc = doc(this.firestore, `Users/${uid}`);
    return docData(usuarioDoc, { idField: 'uid' }).pipe(
      map((usuario: any) => ({
        ...usuario,
        createdAt: usuario.createdAt?.toDate(),
        updatedAt: usuario.updatedAt?.toDate()
      }))
    );
  }

  /**
   * Agregar un nuevo usuario
   */
  async addUsuario(usuario: Omit<Usuario, 'uid' | 'createdAt' | 'updatedAt'>): Promise<string> {
    try {
      // Si viene password en texto plano, hashearlo
      let usuarioData: any = {
        ...usuario,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      };

      if (usuario.password) {
        const hashedPassword = await PasswordUtils.hashPassword(usuario.password);
        usuarioData.password = hashedPassword;
      }

      const docRef = await addDoc(this.usuariosCollection, usuarioData);
      return docRef.id;
    } catch (error) {
      console.error('Error al agregar usuario:', error);
      throw error;
    }
  }

  /**
   * Agregar un nuevo usuario con contraseña
   * @param usuario Datos del usuario sin uid, createdAt, updatedAt
   * @param plainPassword Contraseña en texto plano que será hasheada
   */
  async addUsuarioWithPassword(
    usuario: Omit<Usuario, 'uid' | 'createdAt' | 'updatedAt' | 'password'>,
    plainPassword: string
  ): Promise<string> {
    try {
      // Hashear la contraseña
      const hashedPassword = await PasswordUtils.hashPassword(plainPassword);
      
      const usuarioData = {
        ...usuario,
        password: hashedPassword,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      };

      const docRef = await addDoc(this.usuariosCollection, usuarioData);
      return docRef.id;
    } catch (error) {
      console.error('Error al agregar usuario con contraseña:', error);
      throw error;
    }
  }

  /**
   * Actualizar un usuario existente
   */
  async updateUsuario(uid: string, usuario: Partial<Usuario>): Promise<void> {
    try {
      const usuarioDoc = doc(this.firestore, `Users/${uid}`);
      const { uid: _, createdAt, password, ...updateData } = usuario as any;
      
      // Si se incluye password, hashearlo antes de guardar
      const dataToUpdate: any = {
        ...updateData,
        updatedAt: serverTimestamp()
      };

      if (password) {
        dataToUpdate.password = await PasswordUtils.hashPassword(password);
      }

      await updateDoc(usuarioDoc, dataToUpdate);
    } catch (error) {
      console.error('Error al actualizar usuario:', error);
      throw error;
    }
  }

  /**
   * Actualizar la contraseña de un usuario
   * @param uid ID del usuario
   * @param newPassword Nueva contraseña en texto plano
   */
  async updatePassword(uid: string, newPassword: string): Promise<void> {
    try {
      const usuarioDoc = doc(this.firestore, `Users/${uid}`);
      const hashedPassword = await PasswordUtils.hashPassword(newPassword);
      
      await updateDoc(usuarioDoc, {
        password: hashedPassword,
        updatedAt: serverTimestamp()
      });
    } catch (error) {
      console.error('Error al actualizar contraseña:', error);
      throw error;
    }
  }

  /**
   * Eliminar un usuario
   */
  async deleteUsuario(uid: string): Promise<void> {
    try {
      const usuarioDoc = doc(this.firestore, `Users/${uid}`);
      await deleteDoc(usuarioDoc);
    } catch (error) {
      console.error('Error al eliminar usuario:', error);
      throw error;
    }
  }

  /**
   * Buscar usuarios por correo
   */
  getUsuariosByEmail(correo: string): Observable<Usuario[]> {
    const q = query(this.usuariosCollection, where('correo', '==', correo));
    return collectionData(q, { idField: 'uid' }).pipe(
      map((usuarios: any[]) => usuarios.map(usuario => ({
        ...usuario,
        createdAt: usuario.createdAt?.toDate(),
        updatedAt: usuario.updatedAt?.toDate()
      })))
    );
  }

  /**
   * Buscar usuarios por rol
   */
  getUsuariosByRol(rol: 'cliente' | 'admin'): Observable<Usuario[]> {
    const q = query(this.usuariosCollection, where('rol', '==', rol));
    return collectionData(q, { idField: 'uid' }).pipe(
      map((usuarios: any[]) => usuarios.map(usuario => ({
        ...usuario,
        createdAt: usuario.createdAt?.toDate(),
        updatedAt: usuario.updatedAt?.toDate()
      })))
    );
  }

  /**
   * Buscar usuarios por estado
   */
  getUsuariosByEstado(estado: 'activo' | 'inactivo'): Observable<Usuario[]> {
    const q = query(this.usuariosCollection, where('estado', '==', estado));
    return collectionData(q, { idField: 'uid' }).pipe(
      map((usuarios: any[]) => usuarios.map(usuario => ({
        ...usuario,
        createdAt: usuario.createdAt?.toDate(),
        updatedAt: usuario.updatedAt?.toDate()
      })))
    );
  }
}
