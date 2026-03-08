import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { DialogModule } from 'primeng/dialog';
import { TagModule } from 'primeng/tag';
import { CardModule } from 'primeng/card';
import { ToastModule } from 'primeng/toast';
import { TooltipModule } from 'primeng/tooltip';
import { AvatarModule } from 'primeng/avatar';
import { TimelineModule } from 'primeng/timeline';
import { TabMenuModule } from 'primeng/tabmenu';
import { IconField } from 'primeng/iconfield';
import { InputIcon } from 'primeng/inputicon';
import { Select } from 'primeng/select';
import { MenuItem, MessageService } from 'primeng/api';
import { Pedido, EstadoPedido, EstadisticaPedidos, EstadoOption } from '../../../models/pedido.model';

@Component({
  selector: 'app-order-management',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    TableModule,
    ButtonModule,
    InputTextModule,
    DialogModule,
    TagModule,
    CardModule,
    ToastModule,
    TooltipModule,
    AvatarModule,
    TimelineModule,
    TabMenuModule,
    IconField,
    InputIcon,
    Select
  ],
  providers: [MessageService],
  templateUrl: './order-management.component.html',
  styleUrl: './order-management.component.css'
})
export class OrderManagementComponent implements OnInit {
  pedidos: Pedido[] = [];
  pedidosFiltrados: Pedido[] = [];
  selectedPedido?: Pedido;
  displayDetailDialog: boolean = false;
  searchValue: string = '';
  
  estadisticas: EstadisticaPedidos = {
    pendientes: 0,
    enImpresion: 0,
    enviados: 0,
    entregados: 0,
    ingresosMes: 0
  };

  filtroActual: string = 'Todos';
  
  menuItems: MenuItem[] = [
    { label: 'Todos', icon: 'pi pi-list' },
    { label: 'Pendientes', icon: 'pi pi-clock' },
    { label: 'En impresión', icon: 'pi pi-print' },
    { label: 'Enviados', icon: 'pi pi-truck' },
    { label: 'Entregados', icon: 'pi pi-check-circle' },
    { label: 'Cancelados', icon: 'pi pi-times-circle' }
  ];

  activeMenuItem: MenuItem = this.menuItems[0];

  estadoOptions: EstadoOption[] = [
    { label: 'Pendiente', value: 'Pendiente', icon: '⏳' },
    { label: 'En impresión', value: 'En impresión', icon: '🖨' },
    { label: 'Enviado', value: 'Enviado', icon: '🚚' },
    { label: 'Entregado', value: 'Entregado', icon: '✅' },
    { label: 'Cancelado', value: 'Cancelado', icon: '❌' }
  ];

  nuevoEstadoSeleccionado?: EstadoPedido;

  constructor(private messageService: MessageService) {}

  ngOnInit() {
    this.loadPedidos();
    this.calcularEstadisticas();
    this.aplicarFiltro('Todos');
  }

  loadPedidos() {
    // Datos de ejemplo
    this.pedidos = [
      {
        id: 1,
        numeroPedido: '#PC-2024-001',
        cliente: {
          id: 1,
          nombre: 'Carlos Mendoza',
          email: 'carlos@email.com',
          telefono: '+51 987 654 321',
          ciudad: 'Lima',
          dni: '12345678',
          iniciales: 'CM',
          colorAvatar: 'rgba(124,92,252,0.2)'
        },
        producto: {
          id: 1,
          nombre: 'Camiseta Unisex Premium',
          categoria: 'Camisetas',
          imagen: '👕',
          color: 'Negro',
          colorHex: '#1a1a1a',
          talla: 'M',
          cantidad: 1,
          zonaImpresion: 'Frente',
          precioBase: 45.00
        },
        precioTotal: 55.00,
        estado: 'Pendiente',
        fechaPedido: new Date('2026-02-28T10:32:00'),
        resumenEconomico: {
          precioBase: 45.00,
          personalizacion: 10.00,
          envio: 0,
          total: 55.00
        },
        seguimiento: [
          { estado: 'recibido', descripcion: '✅ Pedido recibido', fecha: new Date('2026-02-28T10:32:00'), completado: true, activo: false },
          { estado: 'pendiente', descripcion: '⏳ Pendiente de aprobación', activo: true, completado: false },
          { estado: 'impresion', descripcion: '🖨 En impresión', completado: false, activo: false },
          { estado: 'enviado', descripcion: '🚚 Enviado', completado: false, activo: false },
          { estado: 'entregado', descripcion: '✅ Entregado', completado: false, activo: false }
        ]
      },
      {
        id: 2,
        numeroPedido: '#PC-2024-002',
        cliente: {
          id: 2,
          nombre: 'Lucía Ríos',
          email: 'lucia@email.com',
          telefono: '+51 987 654 322',
          ciudad: 'Arequipa',
          iniciales: 'LR',
          colorAvatar: 'rgba(252,92,245,0.2)'
        },
        producto: {
          id: 5,
          nombre: 'Hoodie Oversize',
          categoria: 'Sudaderas',
          imagen: '🧥',
          color: 'Morado',
          colorHex: '#7c3aed',
          talla: 'S',
          cantidad: 2,
          zonaImpresion: 'Espalda',
          precioBase: 89.00
        },
        precioTotal: 198.00,
        estado: 'En impresión',
        fechaPedido: new Date('2026-02-28T09:15:00'),
        resumenEconomico: {
          precioBase: 178.00,
          personalizacion: 20.00,
          envio: 0,
          total: 198.00
        },
        seguimiento: [
          { estado: 'recibido', descripcion: '✅ Pedido recibido', fecha: new Date('2026-02-28T09:15:00'), completado: true, activo: false },
          { estado: 'pendiente', descripcion: '✅ Aprobado', fecha: new Date('2026-02-28T10:00:00'), completado: true, activo: false },
          { estado: 'impresion', descripcion: '🖨 En impresión', fecha: new Date('2026-02-28T11:30:00'), activo: true, completado: false },
          { estado: 'enviado', descripcion: '🚚 Enviado', completado: false, activo: false },
          { estado: 'entregado', descripcion: '✅ Entregado', completado: false, activo: false }
        ]
      },
      {
        id: 3,
        numeroPedido: '#PC-2024-003',
        cliente: {
          id: 3,
          nombre: 'María Valdivia',
          email: 'maria@email.com',
          telefono: '+51 987 654 323',
          ciudad: 'Trujillo',
          iniciales: 'MV',
          colorAvatar: 'rgba(74,222,128,0.2)'
        },
        producto: {
          id: 3,
          nombre: 'Polo Deportivo Dry-Fit',
          categoria: 'Polos',
          imagen: '🎽',
          color: 'Azul',
          colorHex: '#3b82f6',
          talla: 'L',
          cantidad: 1,
          zonaImpresion: 'Frente',
          precioBase: 55.00
        },
        precioTotal: 65.00,
        estado: 'Enviado',
        fechaPedido: new Date('2026-02-27T16:48:00'),
        resumenEconomico: {
          precioBase: 55.00,
          personalizacion: 10.00,
          envio: 0,
          total: 65.00
        },
        seguimiento: [
          { estado: 'recibido', descripcion: '✅ Pedido recibido', fecha: new Date('2026-02-27T16:48:00'), completado: true, activo: false },
          { estado: 'pendiente', descripcion: '✅ Aprobado', fecha: new Date('2026-02-27T17:00:00'), completado: true, activo: false },
          { estado: 'impresion', descripcion: '✅ Impreso', fecha: new Date('2026-02-28T09:00:00'), completado: true, activo: false },
          { estado: 'enviado', descripcion: '🚚 Enviado', fecha: new Date('2026-02-28T14:20:00'), activo: true, completado: false },
          { estado: 'entregado', descripcion: '✅ Entregado', completado: false, activo: false }
        ]
      },
      {
        id: 4,
        numeroPedido: '#PC-2024-004',
        cliente: {
          id: 4,
          nombre: 'Jorge Paredes',
          email: 'jorge@email.com',
          telefono: '+51 987 654 324',
          ciudad: 'Cusco',
          iniciales: 'JP',
          colorAvatar: 'rgba(251,191,36,0.2)'
        },
        producto: {
          id: 2,
          nombre: 'Gorra Snapback',
          categoria: 'Gorras',
          imagen: '🧢',
          color: 'Blanco',
          colorHex: '#ffffff',
          talla: 'Única',
          cantidad: 3,
          zonaImpresion: 'Frontal',
          precioBase: 35.00
        },
        precioTotal: 135.00,
        estado: 'Entregado',
        fechaPedido: new Date('2026-02-27T11:20:00'),
        resumenEconomico: {
          precioBase: 105.00,
          personalizacion: 30.00,
          envio: 0,
          total: 135.00
        },
        seguimiento: [
          { estado: 'recibido', descripcion: '✅ Pedido recibido', fecha: new Date('2026-02-27T11:20:00'), completado: true, activo: false },
          { estado: 'pendiente', descripcion: '✅ Aprobado', fecha: new Date('2026-02-27T12:00:00'), completado: true, activo: false },
          { estado: 'impresion', descripcion: '✅ Impreso', fecha: new Date('2026-02-27T15:00:00'), completado: true, activo: false },
          { estado: 'enviado', descripcion: '✅ Enviado', fecha: new Date('2026-02-28T08:00:00'), completado: true, activo: false },
          { estado: 'entregado', descripcion: '✅ Entregado', fecha: new Date('2026-02-28T18:30:00'), activo: true, completado: true }
        ]
      },
      {
        id: 5,
        numeroPedido: '#PC-2024-005',
        cliente: {
          id: 5,
          nombre: 'Andrés Quispe',
          email: 'andres@email.com',
          telefono: '+51 987 654 325',
          ciudad: 'Piura',
          iniciales: 'AQ',
          colorAvatar: 'rgba(248,113,113,0.2)'
        },
        producto: {
          id: 4,
          nombre: 'Tote Bag Canvas',
          categoria: 'Bolsos',
          imagen: '🧣',
          color: 'Natural',
          colorHex: '#d1c4a8',
          talla: 'Única',
          cantidad: 1,
          zonaImpresion: 'Frontal',
          precioBase: 28.00
        },
        precioTotal: 38.00,
        estado: 'Cancelado',
        fechaPedido: new Date('2026-02-26T14:05:00'),
        resumenEconomico: {
          precioBase: 28.00,
          personalizacion: 10.00,
          envio: 0,
          total: 38.00
        },
        seguimiento: [
          { estado: 'recibido', descripcion: '✅ Pedido recibido', fecha: new Date('2026-02-26T14:05:00'), completado: true, activo: false },
          { estado: 'cancelado', descripcion: '❌ Cancelado por el cliente', fecha: new Date('2026-02-26T15:30:00'), activo: true, completado: true }
        ]
      }
    ];
  }

  calcularEstadisticas() {
    this.estadisticas = {
      pendientes: this.pedidos.filter(p => p.estado === 'Pendiente').length,
      enImpresion: this.pedidos.filter(p => p.estado === 'En impresión').length,
      enviados: this.pedidos.filter(p => p.estado === 'Enviado').length,
      entregados: this.pedidos.filter(p => p.estado === 'Entregado').length,
      ingresosMes: this.pedidos
        .filter(p => p.estado !== 'Cancelado')
        .reduce((sum, p) => sum + p.precioTotal, 0)
    };
  }

  aplicarFiltro(filtro: string) {
    this.filtroActual = filtro;
    
    if (filtro === 'Todos') {
      this.pedidosFiltrados = [...this.pedidos];
    } else {
      const estadoMap: { [key: string]: EstadoPedido } = {
        'Pendientes': 'Pendiente',
        'En impresión': 'En impresión',
        'Enviados': 'Enviado',
        'Entregados': 'Entregado',
        'Cancelados': 'Cancelado'
      };
      const estado = estadoMap[filtro];
      this.pedidosFiltrados = this.pedidos.filter(p => p.estado === estado);
    }

    this.aplicarBusqueda();
  }

  onMenuItemClick(item: MenuItem) {
    this.activeMenuItem = item;
    this.aplicarFiltro(item.label || 'Todos');
  }

  aplicarBusqueda() {
    if (!this.searchValue) {
      return;
    }

    const search = this.searchValue.toLowerCase();
    this.pedidosFiltrados = this.pedidosFiltrados.filter(p =>
      p.numeroPedido.toLowerCase().includes(search) ||
      p.cliente.nombre.toLowerCase().includes(search) ||
      p.producto.nombre.toLowerCase().includes(search) ||
      p.cliente.email.toLowerCase().includes(search)
    );
  }

  onSearch() {
    this.aplicarFiltro(this.filtroActual);
  }

  viewPedido(pedido: Pedido) {
    this.selectedPedido = { ...pedido };
    this.nuevoEstadoSeleccionado = pedido.estado;
    this.displayDetailDialog = true;
  }

  hideDetailDialog() {
    this.displayDetailDialog = false;
    this.selectedPedido = undefined;
    this.nuevoEstadoSeleccionado = undefined;
  }

  actualizarEstado() {
    if (!this.selectedPedido || !this.nuevoEstadoSeleccionado) {
      return;
    }

    const index = this.pedidos.findIndex(p => p.id === this.selectedPedido!.id);
    if (index !== -1) {
      this.pedidos[index].estado = this.nuevoEstadoSeleccionado;
      this.pedidos[index].fechaActualizacion = new Date();
      
      this.messageService.add({
        severity: 'success',
        summary: 'Estado actualizado',
        detail: `Pedido ${this.pedidos[index].numeroPedido} actualizado a ${this.nuevoEstadoSeleccionado}`
      });

      this.calcularEstadisticas();
      this.aplicarFiltro(this.filtroActual);
      this.hideDetailDialog();
    }
  }

  getSeverity(estado: EstadoPedido): "success" | "secondary" | "info" | "warn" | "danger" | "contrast" | undefined {
    switch (estado) {
      case 'Pendiente':
        return 'warn';
      case 'En impresión':
        return 'info';
      case 'Enviado':
        return 'secondary';
      case 'Entregado':
        return 'success';
      case 'Cancelado':
        return 'danger';
      default:
        return 'secondary';
    }
  }

  getEstadoIcon(estado: EstadoPedido): string {
    switch (estado) {
      case 'Pendiente':
        return '⏳';
      case 'En impresión':
        return '🖨';
      case 'Enviado':
        return '🚚';
      case 'Entregado':
        return '✅';
      case 'Cancelado':
        return '❌';
      default:
        return '📦';
    }
  }

  getContadorFiltro(filtro: string): number {
    switch (filtro) {
      case 'Todos':
        return this.pedidos.length;
      case 'Pendientes':
        return this.estadisticas.pendientes;
      case 'En impresión':
        return this.estadisticas.enImpresion;
      case 'Enviados':
        return this.estadisticas.enviados;
      case 'Entregados':
        return this.estadisticas.entregados;
      case 'Cancelados':
        return this.pedidos.filter(p => p.estado === 'Cancelado').length;
      default:
        return 0;
    }
  }

  formatFecha(fecha: Date): string {
    return new Intl.DateTimeFormat('es-PE', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(fecha);
  }

  notificarCliente() {
    if (this.selectedPedido) {
      this.messageService.add({
        severity: 'info',
        summary: 'Notificación enviada',
        detail: `Email enviado a ${this.selectedPedido.cliente.email}`
      });
    }
  }

  imprimirOrden() {
    if (this.selectedPedido) {
      this.messageService.add({
        severity: 'info',
        summary: 'Imprimiendo orden',
        detail: `Generando documento para ${this.selectedPedido.numeroPedido}`
      });
    }
  }
}
