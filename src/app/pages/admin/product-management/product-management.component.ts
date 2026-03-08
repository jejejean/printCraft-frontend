import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { InputNumberModule } from 'primeng/inputnumber';
import { DropdownModule } from 'primeng/dropdown';
import { DialogModule } from 'primeng/dialog';
import { TagModule } from 'primeng/tag';
import { CardModule } from 'primeng/card';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ToastModule } from 'primeng/toast';
import { TooltipModule } from 'primeng/tooltip';
import { CheckboxModule } from 'primeng/checkbox';
import { FileUploadModule } from 'primeng/fileupload';
import { SelectButtonModule } from 'primeng/selectbutton';
import { ChipModule } from 'primeng/chip';
import { DataViewModule } from 'primeng/dataview';
import { IconField } from 'primeng/iconfield';
import { InputIcon } from 'primeng/inputicon';
import { Select } from 'primeng/select';
import { ConfirmationService, MessageService } from 'primeng/api';
import { Producto, Categoria, Color, Talla } from '../../../models/producto.model';

interface ViewOption {
  icon: string;
  value: string;
}

@Component({
  selector: 'app-product-management',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    TableModule,
    ButtonModule,
    InputTextModule,
    InputNumberModule,
    DropdownModule,
    DialogModule,
    TagModule,
    CardModule,
    ConfirmDialogModule,
    ToastModule,
    TooltipModule,
    CheckboxModule,
    FileUploadModule,
    SelectButtonModule,
    ChipModule,
    DataViewModule,
    IconField,
    InputIcon,
    Select
  ],
  providers: [ConfirmationService, MessageService],
  templateUrl: './product-management.component.html',
  styleUrl: './product-management.component.css'
})
export class ProductManagementComponent implements OnInit {
  productos: Producto[] = [];
  selectedProductos: Producto[] = [];
  displayDialog: boolean = false;
  displayViewDialog: boolean = false;
  displayDeleteDialog: boolean = false;
  isEditMode: boolean = false;
  searchValue: string = '';
  
  currentProducto: Producto = this.getEmptyProducto();
  selectedProductoView?: Producto;
  selectedProductoToDelete?: Producto;

  // View options
  viewOptions: ViewOption[] = [
    { icon: 'pi pi-table', value: 'grid' },
    { icon: 'pi pi-bars', value: 'list' }
  ];
  selectedView: string = 'grid';

  // Categorías disponibles
  categorias: Categoria[] = [
    { nombre: 'Camisetas', value: 'camisetas' },
    { nombre: 'Polos', value: 'polos' },
    { nombre: 'Gorras', value: 'gorras' },
    { nombre: 'Sudaderas', value: 'sudaderas' },
    { nombre: 'Bolsos', value: 'bolsos' }
  ];

  // Colores disponibles
  coloresDisponibles: Color[] = [
    { nombre: 'Blanco', hexCode: '#ffffff' },
    { nombre: 'Negro', hexCode: '#1a1a1a' },
    { nombre: 'Azul', hexCode: '#3b82f6' },
    { nombre: 'Rojo', hexCode: '#ef4444' },
    { nombre: 'Verde', hexCode: '#22c55e' },
    { nombre: 'Amarillo', hexCode: '#f59e0b' },
    { nombre: 'Morado', hexCode: '#8b5cf6' },
    { nombre: 'Rosa', hexCode: '#ec4899' }
  ];

  // Tallas disponibles
  tallasDisponibles: Talla[] = [
    { nombre: 'XS' },
    { nombre: 'S' },
    { nombre: 'M' },
    { nombre: 'L' },
    { nombre: 'XL' },
    { nombre: 'XXL' },
    { nombre: '3XL' }
  ];

  uploadedImage: string | null = null;

  constructor(
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit() {
    this.loadProductos();
  }

  loadProductos() {
    // Datos de ejemplo
    this.productos = [
      {
        id: 1,
        nombre: 'Camiseta Premium Unisex',
        descripcion: 'Camiseta de alta calidad 100% algodón',
        precioBase: 45.00,
        categoria: 'Camisetas',
        imagen: '👕',
        coloresDisponibles: ['#ffffff', '#1a1a1a', '#3b82f6', '#ef4444', '#22c55e'],
        tallasDisponibles: ['S', 'M', 'L', 'XL'],
        stock: 150,
        estado: 'Nuevo',
        material: 'Tela 100% algodón',
        activo: true
      },
      {
        id: 2,
        nombre: 'Gorra Snapback',
        descripcion: 'Gorra ajustable estilo urbano',
        precioBase: 35.00,
        categoria: 'Gorras',
        imagen: '🧢',
        coloresDisponibles: ['#ffffff', '#1a1a1a', '#92400e'],
        tallasDisponibles: ['Única'],
        stock: 80,
        estado: 'Stock OK',
        material: 'Ajustable',
        activo: true
      },
      {
        id: 3,
        nombre: 'Polo Deportivo Dry-Fit',
        descripcion: 'Polo deportivo con tecnología dry-fit',
        precioBase: 55.00,
        categoria: 'Polos',
        imagen: '🎽',
        coloresDisponibles: ['#ffffff', '#3b82f6', '#ef4444', '#000000'],
        tallasDisponibles: ['S', 'M', 'L', 'XL', 'XXL'],
        stock: 25,
        estado: 'Stock bajo',
        material: 'Poliéster',
        activo: true
      },
      {
        id: 4,
        nombre: 'Tote Bag Canvas',
        descripcion: 'Bolsa reutilizable de lona',
        precioBase: 28.00,
        categoria: 'Bolsos',
        imagen: '🧣',
        coloresDisponibles: ['#ffffff', '#d1c4a8'],
        tallasDisponibles: ['Única'],
        stock: 120,
        estado: 'Nuevo',
        material: 'Algodón pesado',
        activo: true
      },
      {
        id: 5,
        nombre: 'Hoodie Oversize',
        descripcion: 'Sudadera con capucha estilo oversize',
        precioBase: 89.00,
        categoria: 'Sudaderas',
        imagen: '🧥',
        coloresDisponibles: ['#4b5563', '#1a1a1a', '#ffffff', '#7c3aed'],
        tallasDisponibles: ['M', 'L', 'XL', 'XXL'],
        stock: 60,
        estado: 'Stock OK',
        material: 'Fleece',
        activo: true
      }
    ];
  }

  getEmptyProducto(): Producto {
    return {
      id: 0,
      nombre: '',
      descripcion: '',
      precioBase: 0,
      categoria: '',
      coloresDisponibles: [],
      tallasDisponibles: [],
      stock: 0,
      estado: 'Nuevo',
      activo: true
    };
  }

  openNew() {
    this.currentProducto = this.getEmptyProducto();
    this.isEditMode = false;
    this.uploadedImage = null;
    this.resetColorTallaSelections();
    this.displayDialog = true;
  }

  editProducto(producto: Producto) {
    this.currentProducto = { ...producto };
    this.isEditMode = true;
    this.uploadedImage = producto.imagen || null;
    this.syncColorTallaSelections();
    this.displayDialog = true;
  }

  viewProducto(producto: Producto) {
    this.selectedProductoView = producto;
    this.displayViewDialog = true;
  }

  confirmDelete(producto: Producto) {
    this.selectedProductoToDelete = producto;
    this.displayDeleteDialog = true;
  }

  deleteProducto() {
    if (this.selectedProductoToDelete) {
      this.productos = this.productos.filter(p => p.id !== this.selectedProductoToDelete!.id);
      this.messageService.add({
        severity: 'success',
        summary: 'Éxito',
        detail: 'Producto eliminado correctamente'
      });
      this.displayDeleteDialog = false;
      this.selectedProductoToDelete = undefined;
    }
  }

  hideDialog() {
    this.displayDialog = false;
    this.resetColorTallaSelections();
  }

  hideDeleteDialog() {
    this.displayDeleteDialog = false;
    this.selectedProductoToDelete = undefined;
  }

  saveProducto() {
    if (!this.validateProducto()) {
      return;
    }

    // Recoger colores y tallas seleccionadas
    this.currentProducto.coloresDisponibles = this.coloresDisponibles
      .filter(c => c.selected)
      .map(c => c.hexCode);
    
    this.currentProducto.tallasDisponibles = this.tallasDisponibles
      .filter(t => t.selected)
      .map(t => t.nombre);

    if (this.uploadedImage) {
      this.currentProducto.imagen = this.uploadedImage;
    }

    if (this.isEditMode) {
      const index = this.productos.findIndex(p => p.id === this.currentProducto.id);
      if (index !== -1) {
        this.productos[index] = { ...this.currentProducto };
      }
      this.messageService.add({
        severity: 'success',
        summary: 'Éxito',
        detail: 'Producto actualizado correctamente'
      });
    } else {
      this.currentProducto.id = this.productos.length + 1;
      this.currentProducto.fechaCreacion = new Date();
      this.productos.push({ ...this.currentProducto });
      this.messageService.add({
        severity: 'success',
        summary: 'Éxito',
        detail: 'Producto creado correctamente'
      });
    }

    this.hideDialog();
  }

  validateProducto(): boolean {
    if (!this.currentProducto.nombre) {
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'El nombre del producto es requerido'
      });
      return false;
    }
    if (!this.currentProducto.precioBase || this.currentProducto.precioBase <= 0) {
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'El precio debe ser mayor a 0'
      });
      return false;
    }
    if (!this.currentProducto.categoria) {
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'Debe seleccionar una categoría'
      });
      return false;
    }
    return true;
  }

  onImageUpload(event: any) {
    const file = event.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.uploadedImage = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }

  resetColorTallaSelections() {
    this.coloresDisponibles.forEach(c => c.selected = false);
    this.tallasDisponibles.forEach(t => t.selected = false);
  }

  syncColorTallaSelections() {
    // Sincronizar colores seleccionados
    this.coloresDisponibles.forEach(c => {
      c.selected = this.currentProducto.coloresDisponibles.includes(c.hexCode);
    });
    // Sincronizar tallas seleccionadas
    this.tallasDisponibles.forEach(t => {
      t.selected = this.currentProducto.tallasDisponibles.includes(t.nombre);
    });
  }

  getSeverity(estado: string): "success" | "secondary" | "info" | "warn" | "danger" | "contrast" | undefined {
    switch (estado) {
      case 'Nuevo':
        return 'info';
      case 'Stock OK':
        return 'success';
      case 'Stock bajo':
        return 'warn';
      default:
        return 'secondary';
    }
  }

  getColorName(hexCode: string): string {
    const color = this.coloresDisponibles.find(c => c.hexCode === hexCode);
    return color?.nombre || hexCode;
  }

  onViewChange(event: any) {
    this.selectedView = event.value;
  }

  getFilteredProductos(): Producto[] {
    if (!this.searchValue) {
      return this.productos;
    }
    const search = this.searchValue.toLowerCase();
    return this.productos.filter(p =>
      p.nombre.toLowerCase().includes(search) ||
      p.categoria.toLowerCase().includes(search) ||
      p.descripcion?.toLowerCase().includes(search)
    );
  }
}
