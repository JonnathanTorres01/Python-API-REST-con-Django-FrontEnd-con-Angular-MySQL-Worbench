import { Component, OnInit } from '@angular/core';
import { AulaService } from '../../services/aula';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-aulas',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './aulas.html'
})
export class AulasComponent implements OnInit {

  aulas: any[] = [];

  nuevaAula: any = {
    codigo: '',
    nombre: '',
    capacidad: '',
    ubicacion: '',
    disponible: true
  };

  editando: boolean = false;
  aulaId: number | null = null;

  constructor(private aulaService: AulaService) {}

  ngOnInit() {
    this.cargarAulas();
  }

cargarAulas() {
  this.aulaService.getAulas().subscribe((data: any) => {
    console.log("Datos completos:", data);

    this.aulas = data;

    console.log("Numero de Aulas dentro del metodo cargarAulas aulas.ts de components", this.aulas.length);
  });
}


guardarAula() {
  console.log("EDITANDO:", this.editando);
  console.log("ID:", this.aulaId);
  console.log("DATA:", this.nuevaAula);

  if (this.editando) {
    this.aulaService.actualizarAula(this.aulaId!, this.nuevaAula).subscribe({
      next: (res) => {
        console.log("ACTUALIZADO:", res);
        this.resetFormulario();
        this.cargarAulas();
      },
      error: (err) => {
        console.error("ERROR UPDATE:", err);
      }
    });
  } else {
    this.aulaService.crearAula(this.nuevaAula).subscribe(() => {
      this.resetFormulario();
      this.cargarAulas();
    });
  }
}

editarAula(aula: any) {
  console.log("AULA SELECCIONADA:", aula);

  this.editando = true;          // 🔥 activa modo edición
  this.aulaId = aula.id;         // 🔥 guarda el ID (CLAVE para el PUT)

  // 🔥 copia los datos al formulario
  this.nuevaAula = {
    codigo: aula.codigo,
    nombre: aula.nombre,
    capacidad: aula.capacidad,
    ubicacion: aula.ubicacion,
    disponible: aula.disponible
  };


  
  console.log("ID GUARDADO:", this.aulaId);
  console.log("FORMULARIO:", this.nuevaAula);
}

  eliminarAula(id: number) {
    this.aulaService.deleteAula(id).subscribe(() => {
      this.cargarAulas();
    });
  }

  resetFormulario() {
    this.nuevaAula = {
      codigo: '',
      nombre: '',
      capacidad: '',
      ubicacion: '',
      disponible: true
    };
    this.editando = false;
    this.aulaId = null;
  }
}