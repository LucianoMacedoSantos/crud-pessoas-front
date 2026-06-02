import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PessoaService {

  private apiUrl = 'http://localhost:8080/api/pessoas'; // URL da API

  constructor(private http: HttpClient  ) { }

  listarTodas(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
}
