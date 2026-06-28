import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AulaService {

  private apiUrl = 'http://127.0.0.1:8000/api/aulas/';

  private headers = new HttpHeaders({
    'Authorization': 'Token a2f7cde3e2366d8a99482050cc324cf706ec20ef',
    'Content-Type': 'application/json'
  });

  constructor(private http: HttpClient) {}

getAulas(): Observable<any> {
  const headers = new HttpHeaders({
    'Authorization': 'Token a2f7cde3e2366d8a99482050cc324cf706ec20ef'
  });

  return this.http.get('http://127.0.0.1:8000/api/aulas/', { headers });
} 

  crearAula(aula: any): Observable<any> {

   const token = localStorage.getItem('token');
  
    console.log("Service Actualizar de Aula.ts de Service");

    console.log("TOKEN ENVIADO:", token);


  const headers = new HttpHeaders({
    'Authorization': `Token ${token}`
  });

  return this.http.post('http://127.0.0.1:8000/api/aulas/', aula, { headers });
}



 actualizarAula(id: number, aula: any): Observable<any> {
  
   const token = localStorage.getItem('token');
  
    console.log("Service Actualizar de Aula.ts de Service");

    console.log("TOKEN ENVIADO:", token);

  const headers = new HttpHeaders({
    'Authorization':  `Token ${token}`
  });

  return this.http.put(
    `http://127.0.0.1:8000/api/aulas/${id}/`,
    aula,
    { headers }
  );
}



 deleteAula(id: number): Observable<any> {
  
  const token = localStorage.getItem('token');  

  console.log("Service Actualizar de Aula.ts de Service");

  console.log("TOKEN ENVIADO:", token);

  const headers = new HttpHeaders({
    'Authorization': `Token ${token}`
  });

  return this.http.delete(`http://127.0.0.1:8000/api/aulas/${id}/`, { headers });
}


}