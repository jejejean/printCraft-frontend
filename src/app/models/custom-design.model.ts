export interface CustomDesign {
  uid: string;
  usuarioId: string;
  nombreUsuario: string;
  productoId: string;
  nombreProducto: string;
  categoria: string;
  color: string;
  colorHex: string;
  talla: string;
  cantidad: number;
  zonaImpresion: string;
  canvasData: string; // JSON string del canvas de Fabric.js
  imagePreview?: string; // Base64 preview image
  precioBase: number;
  precioPersonalizacion: number;
  precioEnvio: number;
  precioTotal: number;
  estado: 'borrador' | 'confirmado' | 'procesando' | 'completado' | 'cancelado';
  createdAt: Date;
  updatedAt: Date;
}

export interface DesignElement {
  type: 'text' | 'image' | 'shape';
  id: string;
  data: any;
  position: {
    x: number;
    y: number;
  };
  size: {
    width: number;
    height: number;
  };
  rotation?: number;
  opacity?: number;
}

export interface GarmentView {
  name: 'Frente' | 'Espalda' | 'Manga Izq.' | 'Manga Der.';
  canvasData?: string;
  elements: DesignElement[];
}

export interface DesignConfig {
  garmentId: string;
  garmentName: string;
  garmentIcon: string;
  basePrice: number;
  color: {
    name: string;
    hex: string;
  };
  size: string;
  quantity: number;
  views: GarmentView[];
  activeView: string;
  customizationPrice: number;
  shippingPrice: number;
}
