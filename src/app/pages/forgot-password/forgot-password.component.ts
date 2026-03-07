import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    InputTextModule,
    ButtonModule
  ],
  template: `
    <div class="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div class="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8">
        <div class="text-center mb-8">
          <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <i class="pi pi-lock text-blue-600 text-3xl"></i>
          </div>
          <h2 class="text-3xl font-bold text-gray-800 mb-2">¿Olvidaste tu contraseña?</h2>
          <p class="text-gray-600">
            Ingresa tu correo electrónico y te enviaremos instrucciones para recuperar tu cuenta
          </p>
        </div>

        <form class="space-y-4">
          <div>
            <input 
              pInputText 
              type="email" 
              placeholder="Correo electrónico"
              class="w-full"
            />
          </div>
          
          <p-button 
            label="Enviar enlace de recuperación" 
            [style]="{'width': '100%'}"
          ></p-button>
        </form>

        <div class="mt-6 text-center">
          <a routerLink="/login" class="text-blue-600 hover:text-blue-700 font-semibold flex items-center justify-center gap-2">
            <i class="pi pi-arrow-left"></i>
            Volver al inicio de sesión
          </a>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host ::ng-deep .p-inputtext {
      width: 100%;
      padding: 0.875rem 1rem;
      border: 2px solid #e5e7eb;
      border-radius: 0.75rem;
    }
    
    :host ::ng-deep .p-button {
      padding: 0.875rem 1.5rem;
      font-size: 1rem;
      font-weight: 600;
      border-radius: 0.75rem;
      background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
      border: none;
    }
  `]
})
export class ForgotPasswordComponent {}
