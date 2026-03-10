import { Injectable, inject } from '@angular/core';
import { Firestore, collection, collectionData, addDoc, doc, updateDoc, deleteDoc, serverTimestamp } from '@angular/fire/firestore';
import { Observable, map } from 'rxjs';

export interface CustomDesign {
  uid?: string;
  usuarioId: string;
  nombreUsuario: string;
  productoId: string;
  nombreProducto: string;
  color: string;
  colorHex: string;
  talla: string;
  cantidad: number;
  zonaImpresion: string;
  canvasData: string; // JSON string del canvas de Fabric.js
  precioBase: number;
  precioPersonalizacion: number;
  precioTotal: number;
  estado: 'borrador' | 'confirmado' | 'procesando' | 'completado';
  createdAt?: Date;
  updatedAt?: Date;
}

export interface DesignElement {
  type: 'text' | 'image';
  data: any;
  position: { x: number; y: number };
  width?: number;
  height?: number;
}

@Injectable({
  providedIn: 'root'
})
export class DesignService {
  private firestore = inject(Firestore);
  private designsCollection = collection(this.firestore, 'CustomDesigns');
  
  /**
   * Get all custom designs
   */
  getDesigns(): Observable<CustomDesign[]> {
    return collectionData(this.designsCollection, { idField: 'uid' }).pipe(
      map((designs: any[]) => designs.map(design => ({
        ...design,
        createdAt: design.createdAt?.toDate(),
        updatedAt: design.updatedAt?.toDate()
      })))
    );
  }
  
  /**
   * Get designs by user ID
   */
  getDesignsByUser(usuarioId: string): Observable<CustomDesign[]> {
    return this.getDesigns().pipe(
      map(designs => designs.filter(d => d.usuarioId === usuarioId))
    );
  }
  
  /**
   * Get designs by status
   */
  getDesignsByStatus(estado: CustomDesign['estado']): Observable<CustomDesign[]> {
    return this.getDesigns().pipe(
      map(designs => designs.filter(d => d.estado === estado))
    );
  }
  
  /**
   * Save a new design
   */
  async saveDesign(design: Omit<CustomDesign, 'uid'>): Promise<void> {
    const docData = {
      ...design,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    };
    
    await addDoc(this.designsCollection, docData);
  }
  
  /**
   * Update an existing design
   */
  async updateDesign(uid: string, updates: Partial<CustomDesign>): Promise<void> {
    const designDoc = doc(this.firestore, 'CustomDesigns', uid);
    
    await updateDoc(designDoc, {
      ...updates,
      updatedAt: serverTimestamp()
    });
  }
  
  /**
   * Delete a design
   */
  async deleteDesign(uid: string): Promise<void> {
    const designDoc = doc(this.firestore, 'CustomDesigns', uid);
    await deleteDoc(designDoc);
  }
  
  /**
   * Save design to localStorage (for temporary drafts)
   */
  saveDraftToLocalStorage(key: string, data: any): void {
    try {
      localStorage.setItem(`printcraft-draft-${key}`, JSON.stringify(data));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  }
  
  /**
   * Load design from localStorage
   */
  loadDraftFromLocalStorage(key: string): any | null {
    try {
      const data = localStorage.getItem(`printcraft-draft-${key}`);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error loading from localStorage:', error);
      return null;
    }
  }
  
  /**
   * Clear draft from localStorage
   */
  clearDraftFromLocalStorage(key: string): void {
    try {
      localStorage.removeItem(`printcraft-draft-${key}`);
    } catch (error) {
      console.error('Error clearing localStorage:', error);
    }
  }
  
  /**
   * Export canvas as image (PNG)
   */
  exportCanvasAsImage(canvas: any): string {
    return canvas.toDataURL({
      format: 'png',
      quality: 1,
      multiplier: 2 // Higher resolution
    });
  }
  
  /**
   * Calculate total price
   */
  calculateTotal(basePrice: number, customizationPrice: number, quantity: number, shipping: number = 0): number {
    return (basePrice + customizationPrice) * quantity + shipping;
  }
  
  /**
   * Validate design before saving
   */
  validateDesign(design: Partial<CustomDesign>): { valid: boolean; errors: string[] } {
    const errors: string[] = [];
    
    if (!design.usuarioId) errors.push('Usuario no especificado');
    if (!design.productoId) errors.push('Producto no seleccionado');
    if (!design.color) errors.push('Color no seleccionado');
    if (!design.talla) errors.push('Talla no seleccionada');
    if (!design.cantidad || design.cantidad < 1) errors.push('Cantidad inválida');
    if (!design.canvasData) errors.push('Diseño vacío');
    
    return {
      valid: errors.length === 0,
      errors
    };
  }
}
