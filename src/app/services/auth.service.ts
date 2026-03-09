import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, firstValueFrom } from 'rxjs';
import { Firestore, collection, query, where, getDocs } from '@angular/fire/firestore';
import * as bcrypt from 'bcryptjs';

export interface User {
  uid: string;
  nombres: string;
  correo: string;
  rol: 'cliente' | 'admin';
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private firestore = inject(Firestore);
  private currentUserSubject: BehaviorSubject<User | null>;
  public currentUser: Observable<User | null>;

  constructor(private router: Router) {
    // Proteger acceso a localStorage durante SSR
    const storedUser = typeof window !== 'undefined' ? localStorage.getItem('currentUser') : null;
    this.currentUserSubject = new BehaviorSubject<User | null>(
      storedUser ? JSON.parse(storedUser) : null
    );
    this.currentUser = this.currentUserSubject.asObservable();
  }

  public get currentUserValue(): User | null {
    return this.currentUserSubject.value;
  }

  async login(correo: string, password: string): Promise<{ success: boolean; message?: string }> {
    try {
      console.log('🔍 Intentando login con correo:', correo);
      
      // Buscar usuario por correo en Firestore
      const usersCollection = collection(this.firestore, 'Users');
      const q = query(usersCollection, where('correo', '==', correo));
      const querySnapshot = await getDocs(q);

      console.log('📊 Documentos encontrados:', querySnapshot.size);

      if (querySnapshot.empty) {
        console.log('❌ Usuario no encontrado');
        return { success: false, message: 'Usuario no encontrado' };
      }

      const userDoc = querySnapshot.docs[0];
      const userData = userDoc.data();

      console.log('👤 Usuario encontrado:', {
        correo: userData['correo'],
        rol: userData['rol'],
        estado: userData['estado'],
        tienePassword: !!userData['password']
      });

      // Verificar si el usuario existe y tiene password
      if (!userData || !userData['password']) {
        console.log('❌ Usuario sin contraseña');
        return { success: false, message: 'Credenciales inválidas' };
      }

      console.log('🔐 Hash almacenado:', userData['password']);
      console.log('🔑 Password ingresado:', password);

      // Comparar password con bcrypt
      const isPasswordValid = await bcrypt.compare(password, userData['password']);

      console.log('✅ Password válido:', isPasswordValid);

      if (!isPasswordValid) {
        console.log('❌ Contraseña incorrecta');
        return { success: false, message: 'Contraseña incorrecta' };
      }

      // Verificar estado del usuario
      if (userData['estado'] === 'inactivo') {
        console.log('❌ Usuario inactivo');
        return { success: false, message: 'Usuario inactivo. Contacte al administrador' };
      }

      // Crear objeto de usuario sin password
      const user: User = {
        uid: userDoc.id,
        nombres: userData['nombres'],
        correo: userData['correo'],
        rol: userData['rol']
      };

      console.log('✅ Login exitoso para:', user.nombres);

      // Guardar en localStorage
      if (typeof window !== 'undefined') {
        localStorage.setItem('currentUser', JSON.stringify(user));
      }
      
      this.currentUserSubject.next(user);
      return { success: true };

    } catch (error) {
      console.error('❌ Error en login:', error);
      return { success: false, message: 'Error al iniciar sesión. Intente nuevamente' };
    }
  }

  logout(): void {
    // Proteger acceso a localStorage durante SSR
    if (typeof window !== 'undefined') {
      localStorage.removeItem('currentUser');
    }
    this.currentUserSubject.next(null);
    this.router.navigate(['/login']);
  }

  isAuthenticated(): boolean {
    return !!this.currentUserValue;
  }

  isAdmin(): boolean {
    return this.currentUserValue?.rol === 'admin';
  }
}
