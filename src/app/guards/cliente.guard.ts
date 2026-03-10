import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';

/**
 * Guard para proteger rutas de cliente
 * Solo permite el acceso a usuarios autenticados con rol 'cliente'
 */
export const clienteGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Verificar si el usuario está autenticado
  if (!authService.isAuthenticated()) {
    router.navigate(['/login']);
    return false;
  }

  // Verificar si el usuario tiene rol de cliente
  const currentUser = authService.currentUserValue;
  
  if (currentUser?.rol === 'cliente') {
    return true;
  }

  // Si no es cliente (es admin), redirigir al panel de admin
  if (currentUser?.rol === 'admin') {
    router.navigate(['/admin/users']);
    return false;
  }

  // Fallback: redirigir a login
  router.navigate(['/login']);
  return false;
};
