import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
getallpost:string=`${environment.posturl}/posts`
  constructor(private _http:HttpClient) { }


  getpostdata(searchterm:string){
    return this._http.get(this.getallpost +"?q=" + searchterm)
  }
}
