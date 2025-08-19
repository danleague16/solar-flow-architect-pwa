/**
 * Secure storage utility for managing sensitive configuration data
 */

interface StorageOptions {
  encrypt?: boolean;
  prefix?: string;
}

class SecureStorage {
  private prefix: string;
  private encrypt: boolean;

  constructor(options: StorageOptions = {}) {
    this.prefix = options.prefix || 'solar_flow_';
    this.encrypt = options.encrypt || false;
  }

  /**
   * Simple encryption/decryption using base64 encoding
   * Note: This is basic obfuscation, not true encryption
   * For production, consider using Web Crypto API or similar
   */
  private encode(value: string): string {
    if (!this.encrypt) return value;
    return btoa(encodeURIComponent(value));
  }

  private decode(value: string): string {
    if (!this.encrypt) return value;
    try {
      return decodeURIComponent(atob(value));
    } catch {
      return value; // Return as-is if decoding fails
    }
  }

  private getKey(key: string): string {
    return `${this.prefix}${key}`;
  }

  /**
   * Store a value in localStorage
   */
  set(key: string, value: string): void {
    try {
      const encodedValue = this.encode(value);
      localStorage.setItem(this.getKey(key), encodedValue);
    } catch (error) {
      console.error('Failed to store value:', error);
      throw new Error('Storage operation failed');
    }
  }

  /**
   * Retrieve a value from localStorage
   */
  get(key: string): string | null {
    try {
      const storedValue = localStorage.getItem(this.getKey(key));
      if (storedValue === null) return null;
      return this.decode(storedValue);
    } catch (error) {
      console.error('Failed to retrieve value:', error);
      return null;
    }
  }

  /**
   * Remove a value from localStorage
   */
  remove(key: string): void {
    try {
      localStorage.removeItem(this.getKey(key));
    } catch (error) {
      console.error('Failed to remove value:', error);
    }
  }

  /**
   * Clear all values with the current prefix
   */
  clear(): void {
    try {
      const keys = Object.keys(localStorage).filter(key => 
        key.startsWith(this.prefix)
      );
      keys.forEach(key => localStorage.removeItem(key));
    } catch (error) {
      console.error('Failed to clear storage:', error);
    }
  }

  /**
   * Check if a key exists
   */
  has(key: string): boolean {
    return localStorage.getItem(this.getKey(key)) !== null;
  }

  /**
   * Store multiple values at once
   */
  setMultiple(values: Record<string, string>): void {
    Object.entries(values).forEach(([key, value]) => {
      this.set(key, value);
    });
  }

  /**
   * Get multiple values at once
   */
  getMultiple(keys: string[]): Record<string, string | null> {
    const result: Record<string, string | null> = {};
    keys.forEach(key => {
      result[key] = this.get(key);
    });
    return result;
  }
}

// Create instances for different types of data
export const credentialStorage = new SecureStorage({ 
  prefix: 'credentials_', 
  encrypt: true 
});

export const configStorage = new SecureStorage({ 
  prefix: 'config_', 
  encrypt: false 
});

export const cacheStorage = new SecureStorage({ 
  prefix: 'cache_', 
  encrypt: false 
});



export default SecureStorage;