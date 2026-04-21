import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

export interface Viaje {
  id: number;
  destino: string;
  pais: string;
  presupuesto: number;
}

@Component({
  selector: 'app-viajes',
  imports: [CommonModule, FormsModule],
  templateUrl: './viajes.html',
  styleUrl: './viajes.css',
})
export class Viajes {
  viajes: Viaje[] = [];
  nuevoViaje: Viaje = { id: 0, destino: '', pais: '', presupuesto: 0 };
  viajeEditando: Viaje | null = null;
  nextId = 1;

  agregarViaje() {
    if (this.nuevoViaje.destino && this.nuevoViaje.pais && this.nuevoViaje.presupuesto > 0) {
      this.nuevoViaje.id = this.nextId++;
      this.viajes.push({ ...this.nuevoViaje });
      this.nuevoViaje = { id: 0, destino: '', pais: '', presupuesto: 0 };
    }
  }

  editarViaje(viaje: Viaje) {
    this.viajeEditando = { ...viaje };
  }

  guardarEdicion() {
    if (this.viajeEditando) {
      const index = this.viajes.findIndex(v => v.id === this.viajeEditando!.id);
      if (index !== -1) {
        this.viajes[index] = { ...this.viajeEditando };
      }
      this.viajeEditando = null;
    }
  }

  cancelarEdicion() {
    this.viajeEditando = null;
  }

  eliminarViaje(id: number) {
    this.viajes = this.viajes.filter(v => v.id !== id);
  }
}
