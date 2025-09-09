import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
//import { Observable } from 'rxjs';
//import {IStudent} from './student1';
@Injectable({
  providedIn: 'root'
})
export class StudentServices {
  public students=[
  {"id":1001, "name":"rajesh", "marks":90},
  {"id":1002, "name":"suresh", "marks":85},
  {"id":1003, "name":"rakesh", "marks":75},
  {"id":1004, "name":"rammohan", "marks":80},
];
getStudents(){
  return this.students;
}
constructor(){}

//private url:string ='src/app/assets/student.json'
//constructor(private http:HttpClient)
}
