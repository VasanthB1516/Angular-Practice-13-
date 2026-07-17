import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-data-binding',
  standalone: true,
  imports: [FormsModule,],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.css',
})
export class DataBinding {
  firstName: string="Vasanth";
  rollNo:number = 406;
  isActive:boolean = true;
  currentDate : Date = new Date();
  myPlaceholder:string = "Enter Your Name";
  myDivClassName:string ="bg-primary";
  selectedCity:string ="";

  constructor(){
    console.log(this.firstName)

    this.rollNo = 1516;
    console.log(this.rollNo)
    // this.welcomeMessage(); we can call the function here as well it will load when the page renders
  }

  welcomeMessage(){
    alert("Hi Welcome to the Angular19")
  }

  onCityChange(){
    alert("City Changed")
  }



}
