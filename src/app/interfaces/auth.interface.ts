export interface Usuario {
  _id: string;
  username: string;
  email: string;
  twoFactorEnabled: boolean;
  createdAt: string;
  __v: number;
}

// Respuesta de Login y Registro (Paso 1)
export interface AuthResponseStep1 {
  msg: string;
  uid?: string; // ID de usuario
  // Indicador de que requiere activación inicial (twoFactorEnabled: false)
  pendingVerification?: boolean; 
  // Indicador de que requiere código 2FA (twoFactorEnabled: true)
  twoFactor?: boolean; 
}

// Respuesta de Verificación/Activación (Paso 2)
export interface AuthResponseFinal {
  msg: string;
  token: string;
}
