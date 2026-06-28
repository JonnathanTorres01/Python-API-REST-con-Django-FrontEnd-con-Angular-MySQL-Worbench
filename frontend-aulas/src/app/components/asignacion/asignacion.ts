import { Component, OnInit } from '@angular/core';
import { AsignacionService } from '../../services/asignacion';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-aulas',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './asignacion.html'
})

export class AsignacionComponent implements OnInit {

  asignaciones: any[] = [];

  nuevaAsignacion: any = {
    profesor: '',
    aula: '',
    curso: '',
    dia: '',
    hora_inicio: '',
    hora_fin: ''
  };

  editando: boolean = false;
  asignacionId: number | null = null;

  constructor(private asignacionService: AsignacionService) {}

  ngOnInit() {
    this.cargarAsignaciones();
  }

cargarAsignaciones() {
  this.asignacionService.getAsignaciones().subscribe((data: any) => {
    console.log("Datos completos:", data);

    this.asignaciones = data;

    console.log("Numero de Asignaciones dentro del metodo cargarAsignaciones asignaciones.ts de components", this.asignaciones.length);
  });
}


guardarAsignacion() {
  console.log("EDITANDO:", this.editando);
  console.log("ID:", this.asignacionId);
  console.log("DATA:", this.nuevaAsignacion);

  if (this.editando) {
    this.asignacionService.actualizarAsignacion(this.asignacionId!, this.nuevaAsignacion).subscribe({
      next: (res) => {
        console.log("ACTUALIZADO:", res);
        this.resetFormulario();
        this.cargarAsignaciones();
      },
      error: (err) => {
        console.error("ERROR UPDATE:", err);
      }
    });
  } else {
    this.asignacionService.crearAsignacion(this.nuevaAsignacion).subscribe(() => {
      this.resetFormulario();
      this.cargarAsignaciones();
    });
  }
}

editarAsignacion(asignacion: any) {

  console.log("Asignacion SELECCIONADA:", asignacion);

  this.editando = true;          // 🔥 activa modo edición
  this.asignacionId = asignacion.id;         // 🔥 guarda el ID (CLAVE para el PUT)

  // 🔥 copia los datos al formulario
  this.nuevaAsignacion = {
    profesor: asignacion.profesor,
    aula: asignacion.aula,
    curso: asignacion.curso,
    dia: asignacion.dia,
    hora_inicio: asignacion.hora_inicio,
    hora_fin: asignacion.hora_fin
  };
  
  console.log("ID GUARDADO:", this.asignacionId);
  console.log("FORMULARIO:", this.nuevaAsignacion);
}

  eliminarAsignacion(id: number) {

    console.log("Entro al metodo eliminar Asignacion con el ID ", id);

    this.asignacionService.deleteAsignacion(id).subscribe(() => {
      this.cargarAsignaciones();
    });
  }

  resetFormulario() {
    this.nuevaAsignacion= {
    profesor: "",
    aula: "",
    curso: "",
    dia: "",
    hora_inicio: "",
    hora_fin: ""
    };
    this.editando = false;
    this.asignacionId = null;
  }
}
