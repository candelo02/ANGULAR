import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'capitalizar',
  standalone: true
})
export class CapitalizarPipe implements PipeTransform {

  transform(value: string): string {
    if (!value) return value;

    // Convertir toda la cadena a minúsculas y luego capitalizar la primera letra
    return value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
  }

}
