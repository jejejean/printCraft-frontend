import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { DropdownModule } from 'primeng/dropdown';
import { DialogModule } from 'primeng/dialog';
import { TagModule } from 'primeng/tag';
import { AvatarModule } from 'primeng/avatar';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ToastModule } from 'primeng/toast';
import { TooltipModule } from 'primeng/tooltip';
import { ConfirmationService, MessageService } from 'primeng/api';
import { Usuario } from '../../../models/usuario.model';
import { IconField } from "primeng/iconfield";
import { InputIcon } from "primeng/inputicon";
import { Select } from "primeng/select";

@Component({
  selector: 'app-user-management',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    TableModule,
    ButtonModule,
    InputTextModule,
    DropdownModule,
    DialogModule,
    TagModule,
    AvatarModule,
    ConfirmDialogModule,
    ToastModule,
    TooltipModule,
    IconField,
    InputIcon,
    Select
],
  providers: [ConfirmationService, MessageService],
  templateUrl: './user-management.component.html',
  styleUrl: './user-management.component.css'
})
export class UserManagementComponent implements OnInit {
  usuarios: Usuario[] = [];
  selectedUsuarios: Usuario[] = [];
  displayDialog: boolean = false;
  displayViewDialog: boolean = false;
  isEditMode: boolean = false;
  
  usuario!: Usuario; // Usar ! para indicar que se inicializará en ngOnInit
  selectedUsuario: Usuario | null = null;
  
  searchValue: string = '';
  
  ciudades = [
    { label: 'Lima', value: 'Lima' },
    { label: 'Arequipa', value: 'Arequipa' },
    { label: 'Cusco', value: 'Cusco' },
    { label: 'Trujillo', value: 'Trujillo' },
    { label: 'Piura', value: 'Piura' },
    { label: 'Iquitos', value: 'Iquitos' },
    { label: 'Chiclayo', value: 'Chiclayo' }
  ];

  estados = [
    { label: 'Activo', value: 'Activo' },
    { label: 'Inactivo', value: 'Inactivo' }
  ];

  roles = [
    { label: 'Cliente', value: 'Cliente' },
    { label: 'Administrador', value: 'Administrador' }
  ];

  avatarColors = [
    'rgba(124,92,252,0.2)',
    'rgba(252,92,245,0.2)',
    'rgba(251,191,36,0.2)',
    'rgba(74,222,128,0.2)',
    'rgba(248,113,113,0.2)',
  ];

  constructor(
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit() {
    this.usuario = this.getEmptyUsuario(); // Inicializar aquí después de que avatarColors esté disponible
    this.loadUsuarios();
  }

  loadUsuarios() {
    // Datos de ejemplo
    this.usuarios = [
      {
        id: 1,
        nombres: 'Carlos Mendoza',
        email: 'carlos@email.com',
        dni: '12345678',
        telefono: '+51 987 654 321',
        ciudad: 'Lima',
        estado: 'Activo',
        rol: 'Cliente',
        iniciales: 'CM',
        colorAvatar: this.avatarColors[0]
      },
      {
        id: 2,
        nombres: 'Lucía Ríos',
        email: 'lucia@email.com',
        dni: '87654321',
        telefono: '+51 912 345 678',
        ciudad: 'Arequipa',
        estado: 'Activo',
        rol: 'Cliente',
        iniciales: 'LR',
        colorAvatar: this.avatarColors[1]
      },
      {
        id: 3,
        nombres: 'Jorge Paredes',
        email: 'jorge@email.com',
        dni: '45678912',
        telefono: '+51 965 234 789',
        ciudad: 'Cusco',
        estado: 'Inactivo',
        rol: 'Cliente',
        iniciales: 'JP',
        colorAvatar: this.avatarColors[2]
      },
      {
        id: 4,
        nombres: 'María Valdivia',
        email: 'maria@email.com',
        dni: '32165498',
        telefono: '+51 934 567 890',
        ciudad: 'Trujillo',
        estado: 'Activo',
        rol: 'Cliente',
        iniciales: 'MV',
        colorAvatar: this.avatarColors[3]
      },
      {
        id: 5,
        nombres: 'Andrés Quispe',
        email: 'andres@email.com',
        dni: '65498732',
        telefono: '+51 978 123 456',
        ciudad: 'Piura',
        estado: 'Activo',
        rol: 'Administrador',
        iniciales: 'AQ',
        colorAvatar: this.avatarColors[4]
      }
    ];
  }

  getEmptyUsuario(): Usuario {
    return {
      id: 0,
      nombres: '',
      email: '',
      dni: '',
      telefono: '',
      ciudad: '',
      estado: 'Activo',
      rol: 'Cliente',
      iniciales: '',
      colorAvatar: this.avatarColors[0]
    };
  }

  openNew() {
    this.usuario = this.getEmptyUsuario();
    this.isEditMode = false;
    this.displayDialog = true;
  }

  editUsuario(usuario: Usuario) {
    this.usuario = { ...usuario };
    this.isEditMode = true;
    this.displayDialog = true;
  }

  viewUsuario(usuario: Usuario) {
    this.selectedUsuario = usuario;
    this.displayViewDialog = true;
  }

  deleteUsuario(usuario: Usuario) {
    this.confirmationService.confirm({
      message: `¿Estás seguro de que deseas eliminar a <strong>${usuario.nombres}</strong>? Esta acción no se puede deshacer.`,
      header: 'Eliminar Usuario',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Sí, eliminar',
      rejectLabel: 'Cancelar',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => {
        this.usuarios = this.usuarios.filter(u => u.id !== usuario.id);
        this.messageService.add({
          severity: 'success',
          summary: 'Eliminado',
          detail: 'Usuario eliminado correctamente',
          life: 3000
        });
      }
    });
  }

  saveUsuario() {
    if (this.isEditMode) {
      const index = this.usuarios.findIndex(u => u.id === this.usuario.id);
      if (index !== -1) {
        this.usuarios[index] = { ...this.usuario };
        this.messageService.add({
          severity: 'success',
          summary: 'Actualizado',
          detail: 'Usuario actualizado correctamente',
          life: 3000
        });
      }
    } else {
      this.usuario.id = this.usuarios.length + 1;
      this.usuario.iniciales = this.getIniciales(this.usuario.nombres);
      this.usuario.colorAvatar = this.avatarColors[Math.floor(Math.random() * this.avatarColors.length)];
      this.usuarios.push({ ...this.usuario });
      this.messageService.add({
        severity: 'success',
        summary: 'Creado',
        detail: 'Usuario creado correctamente',
        life: 3000
      });
    }
    this.displayDialog = false;
    this.usuario = this.getEmptyUsuario();
  }

  getIniciales(nombre: string): string {
    const palabras = nombre.trim().split(' ');
    if (palabras.length >= 2) {
      return (palabras[0][0] + palabras[1][0]).toUpperCase();
    }
    return palabras[0].substring(0, 2).toUpperCase();
  }

  getSeverity(estado: string): 'success' | 'danger' {
    return estado === 'Activo' ? 'success' : 'danger';
  }

  clear(table: any) {
    table.clear();
    this.searchValue = '';
  }
}
