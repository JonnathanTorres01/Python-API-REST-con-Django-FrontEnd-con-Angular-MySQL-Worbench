import { Component, OnInit } from '@angular/core';
import { ProfesoresService } from '../../services/profesores';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-aulas',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './profesores.html'
})

export class ProfesoresComponent implements OnInit {

  profesores: any[] = [];

  nuevoProfesor: any = {
    id: '',
    cedula: '',
    nombre: '',
    correo: '',
    telefono: '',
    especialidad: '',
    activo: true
  };

  editando: boolean = false;
  profesorId: number | null = null;

  constructor(private profesoresService: ProfesoresService) {}

  ngOnInit() {
    this.cargarProfesores();
  }

cargarProfesores() {
  this.profesoresService.getProfesores().subscribe((data: any) => {
    console.log("Datos completos:", data);

    this.profesores = data;

    console.log("Numero de Aulas dentro del metodo cargarAulas aulas.ts de components", this.profesores.length);
  });
}


guardarProfesor() {
  console.log("EDITANDO:", this.editando);
  console.log("ID:", this.profesorId);
  console.log("DATA:", this.nuevoProfesor);

  if (this.editando) {
    this.profesoresService.actualizarProfesor(this.profesorId!, this.nuevoProfesor).subscribe({
      next: (res) => {
        console.log("ACTUALIZADO:", res);
        this.resetFormulario();
        this.cargarProfesores();
      },
      error: (err) => {
        console.error("ERROR UPDATE:", err);
      }
    });
  } else {
    this.profesoresService.crearProfesor(this.nuevoProfesor).subscribe(() => {
      this.resetFormulario();
      this.cargarProfesores();
    });
  }
}

editarProfesor(profesor: any) {

  console.log("Profesor SELECCIONADA:", profesor);

  this.editando = true;          // 🔥 activa modo edición
  this.profesorId = profesor.id;         // 🔥 guarda el ID (CLAVE para el PUT)

  // 🔥 copia los datos al formulario
  this.nuevoProfesor = {
    id: profesor.id,
    cedula: profesor.cedula,
    nombre: profesor.nombre,
    correo: profesor.correo,
    telefono: profesor.telefono,
    especialidad: profesor.especialidad,
    activo: profesor.activo,
  };


  
  console.log("ID GUARDADO:", this.profesorId);
  console.log("FORMULARIO:", this.nuevoProfesor);
}

  eliminarProfesor(id: number) {

    console.log("Entro al metodo eliminar Profesor con el ID ", id);

    this.profesoresService.deleteProfesor(id).subscribe(() => {
      this.cargarProfesores();
    });
  }

  resetFormulario() {
    this.nuevoProfesor= {
    id: "",
    cedula: "",
    nombre: "",
    correo: "",
    telefono: "",
    especialidad: "",
    activo: true,
    };
    this.editando = false;
    this.profesorId = null;
  }
}