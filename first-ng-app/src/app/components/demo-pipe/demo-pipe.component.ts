import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CapitalizarPipe } from '../../pipes/capitalizar.pipe';

@Component({
  selector: 'app-demo-pipe',
  standalone: true,
  imports: [CommonModule, FormsModule, CapitalizarPipe],
  templateUrl: './demo-pipe.component.html',
  styleUrl: './demo-pipe.component.scss'
})
export class DemoPipeComponent {
  textoOriginal: string = 'hola mundo desde angular';

  ejemplos: string[] = [
    'angular es genial',
    'COMPONENTES STANDALONE',
    'PiPeS pErSoNaLiZaDoS',
    'typescript y angular'
  ];
}
