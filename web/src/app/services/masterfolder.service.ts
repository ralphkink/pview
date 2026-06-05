import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Masterfolder {
  id?: number;
  path: string;
  name: string;
  created_at?: string;
}

@Injectable({
  providedIn: 'root'
})
export class MasterfolderService {
  private apiUrl = 'http://localhost:3000/api/masterfolders';

  constructor(private http: HttpClient) { }

  getAll(): Observable<Masterfolder[]> {
    return this.http.get<Masterfolder[]>(this.apiUrl);
  }

  getById(id: number): Observable<Masterfolder> {
    return this.http.get<Masterfolder>(`${this.apiUrl}/${id}`);
  }

  create(masterfolder: Masterfolder): Observable<Masterfolder> {
    return this.http.post<Masterfolder>(this.apiUrl, masterfolder);
  }

  update(id: number, masterfolder: Masterfolder): Observable<Masterfolder> {
    return this.http.put<Masterfolder>(`${this.apiUrl}/${id}`, masterfolder);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
