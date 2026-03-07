import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-register',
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
          <div class="flex items-center justify-center gap-3 mb-4">
            <div class="w-10 h-10 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
              <i class="pi pi-print text-white text-xl"></i>
            </div>
            <h1 class="text-2xl font-bold text-gray-800">printCraft</h1>
          </div>
          <h2 class="text-3xl font-bold text-gray-800 mb-2">Crear cuenta</h2>
          <p class="text-gray-600">Únete a nuestra comunidad creativa</p>
        </div>

        <form class="space-y-4">
          <div>
            <input 
              pInputText 
              placeholder="Nombre completo"
              class="w-full"
            />
          </div>
          <div>
            <input 
              pInputText 
              type="email" 
              placeholder="Correo electrónico"
              class="w-full"
            />
          </div>
          <div>
            <input 
              pInputText 
              type="password" 
              placeholder="Contraseña"
              class="w-full"
            />
          </div>
          <div>
            <input 
              pInputText 
              type="password" 
              placeholder="Confirmar contraseña"
              class="w-full"
            />
          </div>
          
          <p-button 
            label="Crear cuenta" 
            [style]="{'width': '100%'}"
          ></p-button>
        </form>

        <div class="mt-6 text-center">
          <p class="text-sm text-gray-600">
            ¿Ya tienes cuenta? 
            <a routerLink="/login" class="text-blue-600 hover:text-blue-700 font-semibold ml-1">
              Inicia sesión
            </a>
          </p>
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
export class RegisterComponent {}
