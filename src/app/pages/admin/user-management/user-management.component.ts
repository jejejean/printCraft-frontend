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
import { UsuarioService } from '../../../services/usuario.service';
import { Select } from "primeng/select";
import { IconField } from "primeng/iconfield";
import { InputIcon } from "primeng/inputicon";

// Interfaz extendida para UI
interface UsuarioUI extends Usuario {
  iniciales?: string;
  colorAvatar?: string;
  email?: string; // Para compatibilidad con la vista
}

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
    Select,
    IconField,
    InputIcon
],
  providers: [ConfirmationService, MessageService],
  templateUrl: './user-management.component.html',
  styleUrl: './user-management.component.css'
})
export class UserManagementComponent implements OnInit {
  usuarios: UsuarioUI[] = [];
  usuariosOriginales: UsuarioUI[] = [];
  selectedUsuarios: UsuarioUI[] = [];
  displayDialog: boolean = false;
  displayViewDialog: boolean = false;
  isEditMode: boolean = false;
  
  usuario!: UsuarioUI;
  selectedUsuario: UsuarioUI | null = null;
  
  searchValue: string = '';
  loading: boolean = false;
  filtroRol: string = 'todos';
  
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
    { label: 'Activo', value: 'activo' },
    { label: 'Inactivo', value: 'inactivo' }
  ];

  roles = [
    { label: 'Cliente', value: 'cliente' },
    { label: 'Administrador', value: 'admin' }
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
    private messageService: MessageService,
    private usuarioService: UsuarioService
  ) {}

  ngOnInit() {
    this.usuario = this.getEmptyUsuario();
    this.loadUsuarios();
  }

  loadUsuarios() {
    this.loading = true;
    this.usuarioService.getUsuarios().subscribe({
      next: (usuarios) => {
        this.usuariosOriginales = usuarios.map(usuario => ({
          ...usuario,
          iniciales: this.getIniciales(usuario.nombres),
          colorAvatar: this.avatarColors[Math.floor(Math.random() * this.avatarColors.length)],
          email: usuario.correo // Mapear correo a email para la vista
        }));
        this.aplicarFiltroRol();
        this.loading = false;
      },
      error: (error) => {
        console.error('Error al cargar usuarios:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudieron cargar los usuarios',
          life: 3000
        });
        this.loading = false;
      }
    });
  }

  aplicarFiltroRol() {
    if (this.filtroRol === 'todos') {
      this.usuarios = [...this.usuariosOriginales];
    } else {
      this.usuarios = this.usuariosOriginales.filter(
        usuario => usuario.rol === this.filtroRol
      );
    }
  }

  onFiltroRolChange() {
    this.aplicarFiltroRol();
  }

  getEmptyUsuario(): UsuarioUI {
    return {
      uid: '',
      nombres: '',
      correo: '',
      email: '',
      dni: '',
      telefono: '',
      ciudad: '',
      estado: 'activo',
      rol: 'cliente',
      password: '',
      iniciales: '',
      colorAvatar: this.avatarColors[0],
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  openNew() {
    this.usuario = this.getEmptyUsuario();
    this.isEditMode = false;
    this.displayDialog = true;
  }

  editUsuario(usuario: UsuarioUI) {
    this.usuario = { ...usuario, password: '' }; // No mostrar password por seguridad
    this.isEditMode = true;
    this.displayDialog = true;
  }

  viewUsuario(usuario: UsuarioUI) {
    this.selectedUsuario = usuario;
    this.displayViewDialog = true;
  }

  deleteUsuario(usuario: UsuarioUI) {
    this.confirmationService.confirm({
      message: `¿Estás seguro de que deseas eliminar a <strong>${usuario.nombres}</strong>? Esta acción no se puede deshacer.`,
      header: 'Eliminar Usuario',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Sí, eliminar',
      rejectLabel: 'Cancelar',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => {
        this.usuarioService.deleteUsuario(usuario.uid).then(() => {
          this.messageService.add({
            severity: 'success',
            summary: 'Eliminado',
            detail: 'Usuario eliminado correctamente',
            life: 3000
          });
        }).catch(error => {
          console.error('Error al eliminar usuario:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudo eliminar el usuario',
            life: 3000
          });
        });
      }
    });
  }

  saveUsuario() {
    // Sincronizar email con correo
    this.usuario.correo = this.usuario.email || this.usuario.correo;

    // Validar que existe password al crear nuevo usuario
    if (!this.isEditMode && !this.usuario.password) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Advertencia',
        detail: 'La contraseña es requerida para crear un usuario',
        life: 3000
      });
      return;
    }

    if (this.isEditMode) {
      // En modo edición, solo incluir password si se ingresó uno nuevo
      const updateData: any = { ...this.usuario };
      if (!this.usuario.password) {
        delete updateData.password;
      }

      this.usuarioService.updateUsuario(this.usuario.uid, updateData).then(() => {
        this.messageService.add({
          severity: 'success',
          summary: 'Actualizado',
          detail: 'Usuario actualizado correctamente',
          life: 3000
        });
        this.displayDialog = false;
        this.usuario = this.getEmptyUsuario();
      }).catch(error => {
        console.error('Error al actualizar usuario:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudo actualizar el usuario',
          life: 3000
        });
      });
    } else {
      const { uid, createdAt, updatedAt, iniciales, colorAvatar, email, ...nuevoUsuario } = this.usuario;
      this.usuarioService.addUsuario(nuevoUsuario).then(() => {
        this.messageService.add({
          severity: 'success',
          summary: 'Creado',
          detail: 'Usuario creado correctamente',
          life: 3000
        });
        this.displayDialog = false;
        this.usuario = this.getEmptyUsuario();
      }).catch(error => {
        console.error('Error al crear usuario:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudo crear el usuario',
          life: 3000
        });
      });
    }
  }

  countClientes(): number {
    return this.usuariosOriginales.filter(u => u.rol === 'cliente').length;
  }

  countAdmins(): number {
    return this.usuariosOriginales.filter(u => u.rol === 'admin').length;
  }

  getIniciales(nombre: string): string {
    const palabras = nombre.trim().split(' ');
    if (palabras.length >= 2) {
      return (palabras[0][0] + palabras[1][0]).toUpperCase();
    }
    return palabras[0].substring(0, 2).toUpperCase();
  }

  getSeverity(estado: string): 'success' | 'danger' {
    return estado?.toLowerCase() === 'activo' ? 'success' : 'danger';
  }

}
