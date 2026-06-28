import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProfesoresService {

  private apiUrl = 'http://127.0.0.1:8000/api/profesores/';

  private headers = new HttpHeaders({
    'Authorization': 'Token a2f7cde3e2366d8a99482050cc324cf706ec20ef',
    'Content-Type': 'application/json'
  });

  constructor(private http: HttpClient) {}

getProfesores(): Observable<any> {
  const headers = new HttpHeaders({
    'Authorization': 'Token a2f7cde3e2366d8a99482050cc324cf706ec20ef'
  });

  return this.http.get('http://127.0.0.1:8000/api/profesores/', { headers });
} 

  crearProfesor(profesor: any): Observable<any> {

   const token = localStorage.getItem('token');
  
    console.log("Service Actualizar de Profesor.ts de Service");

    console.log("TOKEN ENVIADO:", token);


  const headers = new HttpHeaders({
    'Authorization': `Token ${token}`
  });

  return this.http.post('http://127.0.0.1:8000/api/profesores/', profesor, { headers });
}



 actualizarProfesor(id: number, profesor: any): Observable<any> {
  
   const token = localStorage.getItem('token');
  
    console.log("Service Actualizar de Profesor.ts de Service");

    console.log("TOKEN ENVIADO:", token);

  const headers = new HttpHeaders({
    'Authorization':  `Token ${token}`
  });

  return this.http.put(
    `http://127.0.0.1:8000/api/profesores/${id}/`,
    profesor,
    { headers }
  );
}



 deleteProfesor(id: number): Observable<any> {
  
  const token = localStorage.getItem('token');  

  console.log("Service Actualizar de Profesor.ts de Service");

  console.log("TOKEN ENVIADO:", token);

  const headers = new HttpHeaders({
    'Authorization': `Token ${token}`
  });

  return this.http.delete(`http://127.0.0.1:8000/api/profesores/${id}/`, { headers });
}


}