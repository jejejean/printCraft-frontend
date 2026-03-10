import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { ButtonModule } from 'primeng/button';
import { DividerModule } from 'primeng/divider';
import { MessageModule } from 'primeng/message';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    InputTextModule,
    PasswordModule,
    ButtonModule,
    DividerModule,
    MessageModule
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  correo: string = '';
  password: string = '';
  errorMessage: string = '';
  loading: boolean = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  async onLogin() {
    this.errorMessage = '';
    this.loading = true;
    
    try {
      const result = await this.authService.login(this.correo, this.password);
      
      if (result.success) {
        const user = this.authService.currentUserValue;
        // Redirigir según el rol del usuario
        if (user?.rol === 'admin') {
          // Admin: redirigir a panel de administración
          this.router.navigate(['/admin/users']);
        } else if (user?.rol === 'cliente') {
          // Cliente: redirigir a diseñador personalizado
          this.router.navigate(['/custom-design']);
        } else {
          // Fallback por defecto
          this.router.navigate(['/']);
        }
      } else {
        this.errorMessage = result.message || 'Error al iniciar sesión';
      }
    } catch (error) {
      this.errorMessage = 'Error al iniciar sesión. Intente nuevamente';
      console.error('Error en login:', error);
    } finally {
      this.loading = false;
    }
  }

  loginWithGoogle() {
    console.log('Login with Google');
    // Lógica para login con Google
  }

  loginWithFacebook() {
    console.log('Login with Facebook');
    // Lógica para login con Facebook
  }
}
