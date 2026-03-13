import { Component, OnInit, ViewChild, ElementRef, AfterViewInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

// PrimeNG imports
import { ButtonModule } from 'primeng/button';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

// Fabric.js
import * as fabric from 'fabric';

// Services
import { ThemeService } from '../../services/theme.service';
import { AuthService } from '../../services/auth.service';

interface Garment {
  id: string;
  name: string;
  icon: string;
  basePrice: number;
  category: string;
}

interface GarmentColor {
  name: string;
  hex: string;
}

interface Size {
  name: string;
  available: boolean;
}

interface DesignStep {
  step: 1 | 2 | 3;
  title: string;
}

// Estado individual por prenda
interface GarmentState {
  garmentId: string;
  color: GarmentColor;
  size: Size;
  quantity: number;
  selectedView: string;
  canvasData?: string;
  configured: boolean;
}

@Component({
  selector: 'app-custom-design',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ButtonModule,
    ToastModule
  ],
  providers: [MessageService],
  templateUrl: './custom-design.component.html',
  styleUrl: './custom-design.component.css'
})
export class CustomDesignComponent implements OnInit, AfterViewInit {
  @ViewChild('canvasElement', { static: false }) canvasElement!: ElementRef<HTMLCanvasElement>;
  
  private router = inject(Router);
  private messageService = inject(MessageService);
  private themeService = inject(ThemeService);
  private authService = inject(AuthService);
  
  // Fabric canvas (will be initialized with fabric.Canvas after installation)
  canvas!: any;
  
  // Current step
  currentStep: 1 | 2 | 3 = 1;
  
  // Garments catalog
  garments: Garment[] = [
    { id: 'tshirt', name: 'Camiseta Unisex', icon: '👕', basePrice: 45.00, category: 'Camisetas' },
    { id: 'hoodie', name: 'Hoodie', icon: '🧥', basePrice: 89.00, category: 'Hoodies' },
    { id: 'polo', name: 'Polo Deportivo', icon: '🎽', basePrice: 55.00, category: 'Polos' },
    { id: 'cap', name: 'Gorra Snapback', icon: '🧢', basePrice: 35.00, category: 'Accesorios' },
    { id: 'bag', name: 'Tote Bag', icon: '🧣', basePrice: 28.00, category: 'Accesorios' }
  ];
  
  // Available colors
  colors: GarmentColor[] = [
    { name: 'Blanco', hex: '#ffffff' },
    { name: 'Negro', hex: '#1a1a1a' },
    { name: 'Azul', hex: '#3b82f6' },
    { name: 'Rojo', hex: '#ef4444' },
    { name: 'Verde', hex: '#22c55e' },
    { name: 'Amarillo', hex: '#f59e0b' },
    { name: 'Morado', hex: '#8b5cf6' },
    { name: 'Rosa', hex: '#ec4899' },
    { name: 'Gris', hex: '#6b7280' },
    { name: 'Naranja', hex: '#f97316' }
  ];
  
  // Available sizes
  sizes: Size[] = [
    { name: 'XS', available: false },
    { name: 'S', available: true },
    { name: 'M', available: true },
    { name: 'L', available: true },
    { name: 'XL', available: true },
    { name: 'XXL', available: true },
    { name: '3XL', available: false },
    { name: '4XL', available: false }
  ];
  
  // View options
  views: string[] = ['Frente', 'Espalda', 'Manga Izq.', 'Manga Der.'];
  
  // Múltiple selección de prendas
  selectedGarments: Set<string> = new Set();
  activeGarmentId: string | null = null;
  garmentStates: Map<string, GarmentState> = new Map();
  
  // Pricing
  designPrice = 10.00;
  shippingPrice = 0.00;
  
  // Sidebar state
  sidebarCollapsed = false;
  
  ngOnInit(): void {
    // Always start at step 1 when navigating to this page
    this.currentStep = 1;
    this.selectedGarments.clear();
    this.garmentStates.clear();
    this.activeGarmentId = null;
    
    // Clear any previous session data when starting fresh
    if (typeof window !== 'undefined') {
      localStorage.removeItem('printcraft-selected-garments');
      localStorage.removeItem('printcraft-garment-states');
    }
  }
  
  ngAfterViewInit(): void {
    if (this.currentStep === 2) {
      this.initializeCanvas();
    }
  }
  
  // ═══════════════════════════════════════
  // STEP 1 - GARMENT SELECTION (MÚLTIPLE)
  // ═══════════════════════════════════════
  
  toggleGarmentSelection(garment: Garment): void {
    if (this.selectedGarments.has(garment.id)) {
      // Deseleccionar
      this.selectedGarments.delete(garment.id);
      this.garmentStates.delete(garment.id);
    } else {
      // Seleccionar y crear estado inicial
      this.selectedGarments.add(garment.id);
      this.garmentStates.set(garment.id, {
        garmentId: garment.id,
        color: this.colors[0], // Blanco por defecto
        size: this.sizes[2],   // M por defecto
        quantity: 1,
        selectedView: 'Frente',
        configured: false
      });
    }
  }
  
  isGarmentSelected(garmentId: string): boolean {
    return this.selectedGarments.has(garmentId);
  }
  
  getSelectedCount(): number {
    return this.selectedGarments.size;
  }
  
  continueToDesign(): void {
    if (this.selectedGarments.size === 0) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Advertencia',
        detail: 'Por favor selecciona al menos una prenda'
      });
      return;
    }
    
    this.currentStep = 2;
    
    // Activar la primera prenda seleccionada
    this.activeGarmentId = Array.from(this.selectedGarments)[0];
    
    // Initialize canvas after view update
    setTimeout(() => {
      this.initializeCanvas();
    }, 100);
  }
  
  // ═══════════════════════════════════════
  // STEP 2 - DESIGN & CUSTOMIZATION (MÚLTIPLES PRENDAS)
  // ═══════════════════════════════════════
  
  switchToGarment(garmentId: string): void {
    if (!this.activeGarmentId) return;
    
    // Guardar el canvas actual
    this.saveCurrentCanvas();
    
    // Cambiar a la nueva prenda
    this.activeGarmentId = garmentId;
    
    // Reinicializar canvas con los datos de la nueva prenda
    setTimeout(() => {
      this.initializeCanvas();
      this.loadGarmentCanvas(garmentId);
    }, 50);
    
    this.messageService.add({
      severity: 'info',
      summary: 'Prenda cambiada',
      detail: `Ahora estás editando: ${this.getGarmentName(garmentId)}`
    });
  }
  
  saveCurrentCanvas(): void {
    if (!this.canvas || !this.activeGarmentId) return;
    
    const state = this.garmentStates.get(this.activeGarmentId);
    if (state) {
      state.canvasData = JSON.stringify(this.canvas.toJSON());
      state.configured = true;
    }
  }
  
  loadGarmentCanvas(garmentId: string): void {
    const state = this.garmentStates.get(garmentId);
    if (state && state.canvasData && this.canvas) {
      this.canvas.loadFromJSON(state.canvasData).then(() => {
        this.canvas.renderAll();
      });
    }
  }
  
  getActiveGarment(): Garment | undefined {
    if (!this.activeGarmentId) return undefined;
    return this.garments.find(g => g.id === this.activeGarmentId);
  }
  
  getActiveState(): GarmentState | undefined {
    if (!this.activeGarmentId) return undefined;
    return this.garmentStates.get(this.activeGarmentId);
  }
  
  getGarmentName(garmentId: string): string {
    return this.garments.find(g => g.id === garmentId)?.name || '';
  }
  
  getGarmentIcon(garmentId: string): string {
    return this.garments.find(g => g.id === garmentId)?.icon || '';
  }
  
  isGarmentConfigured(garmentId: string): boolean {
    return this.garmentStates.get(garmentId)?.configured || false;
  }
  
  initializeCanvas(): void {
    // SSR Safety: Only initialize canvas in browser
    if (typeof window === 'undefined' || !this.canvasElement) return;
    
    this.canvas = new fabric.Canvas(this.canvasElement.nativeElement, {
      width: 400,
      height: 500,
      backgroundColor: '#f0f0f0'
    });
    
    // Add print zone guide
    this.addPrintZone();
    
    // Load saved design for this specific garment
    if (this.activeGarmentId) {
      this.loadGarmentCanvas(this.activeGarmentId);
    }
  }
  
  addPrintZone(): void {
    const rect = new fabric.Rect({
      left: 150,
      top: 180,
      width: 200,
      height: 240,
      fill: 'transparent',
      stroke: '#7c5cfc',
      strokeWidth: 2,
      strokeDashArray: [5, 5],
      selectable: false,
      evented: false
    });
    
    (rect as any).name = 'printZone';
    this.canvas.add(rect);
    this.canvas.sendObjectToBack(rect);
  }
  
  changeView(view: string): void {
    const state = this.getActiveState();
    if (state) {
      state.selectedView = view;
      this.messageService.add({
        severity: 'info',
        summary: 'Vista cambiada',
        detail: `Ahora estás editando: ${view}`
      });
    }
  }
  
  selectColor(color: GarmentColor): void {
    const state = this.getActiveState();
    if (!state) return;
    
    state.color = color;
    
    // Update canvas background to simulate garment color change
    if (this.canvas) {
      this.canvas.backgroundColor = color.hex === '#ffffff' ? '#f0f0f0' : color.hex;
      this.canvas.renderAll();
    }
  }
  
  selectSize(size: Size): void {
    if (!size.available) return;
    const state = this.getActiveState();
    if (state) {
      state.size = size;
    }
  }
  
  changeQuantity(garmentId: string, delta: number): void {
    const state = this.garmentStates.get(garmentId);
    if (state) {
      state.quantity = Math.max(1, state.quantity + delta);
    }
  }
  
  // ═══════════════════════════════════════
  // PRICING HELPERS
  // ═══════════════════════════════════════
  
  getGarmentById(garmentId: string): Garment | undefined {
    return this.garments.find(g => g.id === garmentId);
  }
  
  getGarmentPrice(garmentId: string): number {
    const garment = this.getGarmentById(garmentId);
    const basePrice = garment?.basePrice || 0;
    return basePrice + this.designPrice;
  }
  
  getGarmentSubtotal(garmentId: string): number {
    const state = this.garmentStates.get(garmentId);
    if (!state) return 0;
    return this.getGarmentPrice(garmentId) * state.quantity;
  }
  
  // ═══════════════════════════════════════
  // CANVAS TOOLS
  // ═══════════════════════════════════════
  
  addText(): void {
    const text = new fabric.IText('MI DISEÑO', {
      left: 250,
      top: 300,
      fontFamily: 'Syne',
      fontSize: 32,
      fontWeight: 'bold',
      fill: '#ffffff',
      stroke: '#000000',
      strokeWidth: 0.5,
      shadow: new fabric.Shadow({
        color: 'rgba(0,0,0,0.5)',
        blur: 8,
        offsetX: 0,
        offsetY: 2
      })
    });
    
    this.canvas.add(text);
    this.canvas.setActiveObject(text);
    this.canvas.renderAll();
    
    this.messageService.add({
      severity: 'success',
      summary: 'Texto agregado',
      detail: 'Haz doble clic para editar el texto'
    });
  }
  
  addImage(): void {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    
    input.onchange = (e: any) => {
      const file = e.target.files[0];
      if (!file) return;
      
      const reader = new FileReader();
      reader.onload = async (event: any) => {
        try {
          const img = await fabric.FabricImage.fromURL(event.target.result);
          img.scaleToWidth(150);
          img.set({
            left: 250,
            top: 300
          });
          this.canvas.add(img);
          this.canvas.setActiveObject(img);
          this.canvas.renderAll();
          
          this.messageService.add({
            severity: 'success',
            summary: 'Imagen agregada',
            detail: 'Puedes moverla y redimensionarla'
          });
        } catch (error) {
          console.error('Error loading image:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudo cargar la imagen'
          });
        }
      };
      reader.readAsDataURL(file);
    };
    
    input.click();
  }
  
  deleteSelected(): void {
    const activeObjects = this.canvas.getActiveObjects();
    if (activeObjects.length > 0) {
      activeObjects.forEach((obj: any) => {
        if ((obj as any).name !== 'printZone') {
          this.canvas.remove(obj);
        }
      });
      this.canvas.discardActiveObject();
      this.canvas.renderAll();
    }
  }
  
  clearCanvas(): void {
    const objects = this.canvas.getObjects().filter((obj: any) => obj.name !== 'printZone');
    objects.forEach((obj: any) => this.canvas.remove(obj));
    this.canvas.renderAll();
    
    this.messageService.add({
      severity: 'info',
      summary: 'Canvas limpio',
      detail: 'Todos los elementos fueron eliminados'
    });
  }
  
  undoLastAction(): void {
    const objects = this.canvas.getObjects().filter((obj: any) => obj.name !== 'printZone');
    if (objects.length > 0) {
      this.canvas.remove(objects[objects.length - 1]);
      this.canvas.renderAll();
    }
  }
  
  saveDesign(): void {
    if (typeof window === 'undefined') return;
    
    // Guardar canvas actual
    this.saveCurrentCanvas();
    
    // Guardar todos los estados
    const statesArray = Array.from(this.garmentStates.entries());
    localStorage.setItem('printcraft-garment-states', JSON.stringify(statesArray));
    localStorage.setItem('printcraft-selected-garments', JSON.stringify(Array.from(this.selectedGarments)));
    
    this.messageService.add({
      severity: 'success',
      summary: 'Borrador guardado',
      detail: `${this.selectedGarments.size} prenda(s) guardada(s) correctamente`
    });
  }
  
  // ═══════════════════════════════════════
  // STEP 3 - CONFIRMATION
  // ═══════════════════════════════════════
  
  continueToConfirmation(): void {
    // Save design before continuing
    this.saveDesign();
    this.currentStep = 3;
  }
  
  backToDesign(): void {
    this.currentStep = 2;
    setTimeout(() => {
      this.initializeCanvas();
    }, 100);
  }
  
  backToGarmentSelection(): void {
    this.currentStep = 1;
  }
  
  confirmOrder(): void {
    this.messageService.add({
      severity: 'success',
      summary: 'Pedido confirmado',
      detail: `${this.selectedGarments.size} prenda(s) agregada(s) al pedido`
    });
    
    // Clear saved data
    if (typeof window !== 'undefined') {
      localStorage.removeItem('printcraft-selected-garments');
      localStorage.removeItem('printcraft-garment-states');
    }
    
    // Navigate to payment or admin
    setTimeout(() => {
      this.router.navigate(['/admin/orders']);
    }, 2000);
  }
  
  // ═══════════════════════════════════════
  // HELPER METHODS
  // ═══════════════════════════════════════
  
  getSubtotal(): number {
    let total = 0;
    this.garmentStates.forEach((state, garmentId) => {
      const garment = this.garments.find(g => g.id === garmentId);
      if (garment) {
        total += (garment.basePrice + this.designPrice) * state.quantity;
      }
    });
    return total;
  }
  
  getTotal(): number {
    return this.getSubtotal() + this.shippingPrice;
  }
  
  goToHome(): void {
    this.router.navigate(['/']);
  }
  
  // ═══════════════════════════════════════
  // SIDEBAR ACTIONS
  // ═══════════════════════════════════════
  
  toggleSidebar(): void {
    this.sidebarCollapsed = !this.sidebarCollapsed;
  }
  
  navigateToDesigns(): void {
    // Clear any previous design session when starting a new one
    if (typeof window !== 'undefined') {
      localStorage.removeItem('printcraft-selected-garments');
      localStorage.removeItem('printcraft-garment-states');
    }
    
    // Reset to step 1
    this.currentStep = 1;
    this.selectedGarments.clear();
    this.garmentStates.clear();
    this.activeGarmentId = null;
    
    // If already on the route, just reset the state
    if (this.router.url === '/custom-design') {
      // Force view refresh by navigating away and back
      this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
        this.router.navigate(['/custom-design']);
      });
    } else {
      this.router.navigate(['/custom-design']);
    }
  }
  
  navigateToOrders(): void {
    this.router.navigate(['/admin/orders']);
  }
  
  toggleTheme(): void {
    const currentTheme = this.themeService.theme();
    this.themeService.toggleTheme();
    
    this.messageService.add({
      severity: 'success',
      summary: 'Tema cambiado',
      detail: `Tema ${currentTheme === 'dark' ? 'claro' : 'oscuro'} activado`
    });
  }
  
  logout(): void {
    // Clear any design session data
    if (typeof window !== 'undefined') {
      localStorage.removeItem('printcraft-selected-garments');
      localStorage.removeItem('printcraft-garment-states');
    }
    
    this.authService.logout();
    this.messageService.add({
      severity: 'info',
      summary: 'Sesión cerrada',
      detail: 'Has cerrado sesión correctamente'
    });
  }
  
  getCurrentTheme(): string {
    return this.themeService.theme();
  }
}
