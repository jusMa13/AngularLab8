import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.css']
  // SINOPSIS: ¡Aquí NO debe haber "standalone: true" ni "imports"!
})
 export class AppComponent implements OnInit {
  title = 'Lista de Personas';
  personas: any[] = [];

  private apiUrl = 'https://localhost:7001/api/personas'; // Pon tu puerto real de la API

  constructor(private http: HttpClient) { }

  ngOnInit(): void {
    this.obtenerPersonas();
  }

  obtenerPersonas() {
    const headers = new HttpHeaders({
      'X-Api-Key': 'MiSuperClaveSecreta123'
    });

    this.http.get<any[]>(this.apiUrl, { headers }).subscribe({
      next: (data) => {
        this.personas = data;
      },
      error: (err) => {
        console.error('Error al conectar con la API:', err);
      }
    });
  }
}
