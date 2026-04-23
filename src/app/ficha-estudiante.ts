import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-ficha-estudiante',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './ficha-estudiante.html',
  styleUrl: './ficha-estudiante.css'
})
export class FichaEstudianteComponent {
  protected nombre = '';
  protected codigo: number | null = null;
  protected programa = 'PBC';
  protected semestre = 1;
  protected correo = '';
  protected tieneBeca = false;
  protected colorFavorito = '#1f6feb';

  protected readonly contadorGuardados = signal(0);
  protected readonly estadoGuardado = signal('Sin guardar');

  protected guardar(): void {
    const ficha = {
      nombre: this.nombre,
      codigo: this.codigo,
      programa: this.programa,
      semestre: this.semestre,
      correo: this.correo,
      tieneBeca: this.tieneBeca,
      colorFavorito: this.colorFavorito
    };

    console.log('Ficha del estudiante:', ficha);
    this.contadorGuardados.update((valor) => valor + 1);
    this.estadoGuardado.set('Guardado ✓');
    alert(`Datos guardados para ${this.nombre || 'estudiante'}.`);
  }

  protected limpiar(): void {
    this.nombre = '';
    this.codigo = null;
    this.programa = 'PBC';
    this.semestre = 1;
    this.correo = '';
    this.tieneBeca = false;
    this.colorFavorito = '#1f6feb';
    this.estadoGuardado.set('Sin guardar');
  }


  protected correoValido(): boolean {
    return this.correo.trim().toLowerCase().endsWith('@unipaz.edu.co');
  }
}
