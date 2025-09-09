import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class IpAddressService {
  async getIp(): Promise<string> {
    try {
      const response = await fetch('https://api64.ipify.org?format=json');
      const data = await response.json();
      return data.ip;
    } catch (error) {
      console.error('Error obteniendo la IP:', error);
      return 'No disponible';
    }
  }
}
