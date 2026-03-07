import { Injectable, signal, effect } from '@angular/core';

export type Theme = 'light' | 'dark';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  // Signal para el tema actual
  theme = signal<Theme>(this.getInitialTheme());

  constructor() {
    // Effect para aplicar el tema cuando cambie
    effect(() => {
      const currentTheme = this.theme();
      this.applyTheme(currentTheme);
    });
  }

  /**
   * Obtiene el tema inicial desde localStorage o usa el tema del sistema
   */
  private getInitialTheme(): Theme {
    // Proteger acceso a window durante SSR
    if (typeof window === 'undefined') {
      return 'dark'; // Tema por defecto durante SSR
    }

    // Intentar obtener del localStorage
    const savedTheme = localStorage.getItem('printcraft-theme') as Theme;
    if (savedTheme === 'light' || savedTheme === 'dark') {
      return savedTheme;
    }

    // Si no hay tema guardado, usar el preferido del sistema
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }

    return 'light';
  }

  /**
   * Aplica el tema al documento
   */
  private applyTheme(theme: Theme): void {
    // Proteger acceso a window durante SSR
    if (typeof window === 'undefined') {
      return;
    }

    const html = document.documentElement;
    
    // Remover ambas clases primero
    html.classList.remove('light-theme', 'dark-theme');
    
    // Agregar la clase del tema actual
    html.classList.add(`${theme}-theme`);
    
    // Guardar en localStorage
    localStorage.setItem('printcraft-theme', theme);
  }

  /**
   * Alterna entre tema claro y oscuro
   */
  toggleTheme(): void {
    this.theme.update(current => current === 'dark' ? 'light' : 'dark');
  }

  /**
   * Establece un tema específico
   */
  setTheme(theme: Theme): void {
    this.theme.set(theme);
  }

  /**
   * Obtiene el tema actual
   */
  getCurrentTheme(): Theme {
    return this.theme();
  }

  /**
   * Verifica si el tema actual es oscuro
   */
  isDarkTheme(): boolean {
    return this.theme() === 'dark';
  }
}
