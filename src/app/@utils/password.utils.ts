import * as bcrypt from 'bcryptjs';

/**
 * Utilidades para manejo de contraseñas con bcrypt
 */
export class PasswordUtils {
  /**
   * Hashea una contraseña usando bcrypt
   * @param password Contraseña en texto plano
   * @param saltRounds Número de rondas para el salt (default: 10)
   * @returns Promise con la contraseña hasheada
   */
  static async hashPassword(
    password: string,
    saltRounds: number = 10,
  ): Promise<string> {
    try {
      const salt = await bcrypt.genSalt(saltRounds);
      const hashedPassword = await bcrypt.hash(password, salt);
      return hashedPassword;
    } catch (error) {
      console.error('Error al hashear contraseña:', error);
      throw new Error('Error al procesar la contraseña');
    }
  }

  /**
   * Compara una contraseña en texto plano con un hash
   * @param password Contraseña en texto plano
   * @param hash Hash de contraseña a comparar
   * @returns Promise<boolean> true si coinciden
   */
  static async comparePassword(
    password: string,
    hash: string,
  ): Promise<boolean> {
    try {
      return await bcrypt.compare(password, hash);
    } catch (error) {
      console.error('Error al comparar contraseña:', error);
      return false;
    }
  }

  /**
   * Valida la fortaleza de una contraseña
   * @param password Contraseña a validar
   * @returns Objeto con resultado de validación
   */
  static validatePasswordStrength(password: string): {
    isValid: boolean;
    errors: string[];
  } {
    const errors: string[] = [];

    if (password.length < 8) {
      console.log('Password validation failed: too short');
      errors.push('La contraseña debe tener al menos 8 caracteres');
    }

    if (!/[A-Z]/.test(password)) {
      console.log('Password validation failed: missing uppercase letter');
      errors.push('Debe contener al menos una letra mayúscula');
    }

    if (!/[a-z]/.test(password)) {
      console.log('Password validation failed: missing lowercase letter');
      errors.push('Debe contener al menos una letra minúscula');
    }

    if (!/[0-9]/.test(password)) {
      console.log('Password validation failed: missing number');
      errors.push('Debe contener al menos un número');
    }

    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
      console.log('Password validation failed: missing special character');
      errors.push('Debe contener al menos un carácter especial');
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  }

  /**
   * Genera una contraseña aleatoria segura
   * @param length Longitud de la contraseña (default: 12)
   * @returns Contraseña aleatoria
   */
  static generateRandomPassword(length: number = 12): string {
    const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowercase = 'abcdefghijklmnopqrstuvwxyz';
    const numbers = '0123456789';
    const special = '!@#$%^&*().';
    const allChars = uppercase + lowercase + numbers + special;

    let password = '';

    // Asegurar que tiene al menos uno de cada tipo
    password += uppercase[Math.floor(Math.random() * uppercase.length)];
    password += lowercase[Math.floor(Math.random() * lowercase.length)];
    password += numbers[Math.floor(Math.random() * numbers.length)];
    password += special[Math.floor(Math.random() * special.length)];

    // Completar el resto
    for (let i = password.length; i < length; i++) {
      password += allChars[Math.floor(Math.random() * allChars.length)];
    }

    // Mezclar los caracteres
    return password
      .split('')
      .sort(() => Math.random() - 0.5)
      .join('');
  }
}
