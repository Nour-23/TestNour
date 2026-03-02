import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Res } from '../models/res';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class ResserviceService {

  
  constructor(private http:HttpClient) { }
  showallsugg():Observable<Res[]>{
    return this.http.get<Res[]>('http://localhost:3000/residences')
  }
  showsugg(id:any):Observable<Res>{
    return this.http.get<Res>('http://localhost:3000/residences'+'/'+id)
  }
  deletesugg(id:any):Observable<any>{
    return this.http.delete<any>('http://localhost:3000/residences'+'/'+id)
  }

  createsugg(r:Res):Observable<Res>{
    return this.http.post<Res>('http://localhost:3000/residences', r)
  }

  
}
