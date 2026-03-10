import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';

/**
 * Guard para proteger rutas de administrador
 * Solo permite el acceso a usuarios autenticados con rol 'admin'
 */
export const adminGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Verificar si el usuario está autenticado
  if (!authService.isAuthenticated()) {
    router.navigate(['/login']);
    return false;
  }

  // Verificar si el usuario tiene rol de admin
  const currentUser = authService.currentUserValue;
  
  if (currentUser?.rol === 'admin') {
    return true;
  }

  // Si no es admin, redirigir al área de cliente
  router.navigate(['/custom-design']);
  return false;
};
