import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { StudentDetails } from './student-details/student-details';
import { StudentMarks } from './student-marks/student-marks';
import { StudentServices } from './student';
import { Pipe,PipeTransform } from '@angular/core';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
//import { Transform } from 'stream';
//import { HttpClient } from '@angular/common/http';
@Component({
  selector: 'app-root',
  imports: [StudentMarks,StudentDetails,BrowserModule,FormsModule],
  providers:[StudentServices],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class NamePipe implements PipeTransform{
 protected readonly title = signal('httpObservation_demo');
  @Pipe({
    name:'namePipe',
    standalone:true
   
  })
  Transform(value:string,defaultValue:string):string{
    if(value!=""){
      return value;
    }
    else{
      return defaultValue;
    }
  }
}
@NgModule({
  declarations:[],
  imports:[BrowserModule,FormsModule],
  providers:[],
  bootstrap:[App]

})
export class App{
  title = 'httpObservation_demo';
  constructor(){
    console.log('App component intialiazed')
  }
}

