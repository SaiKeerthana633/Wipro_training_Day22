import { Component } from '@angular/core';

@Component({
  selector: 'app-student-details',
  imports: [],
  templateUrl: './student-details.html',
  styleUrl: './student-details.css'
})
export class StudentDetails {
public students=[
  {"id":1001, "name":"rajesh", "marks":90},
  {"id":1002, "name":"suresh", "marks":85},
  {"id":1003, "name":"rakesh", "marks":75},
  {"id":1004, "name":"rammohan", "marks":80},
];
constructor(){}
ngOnInit(){
}
}
