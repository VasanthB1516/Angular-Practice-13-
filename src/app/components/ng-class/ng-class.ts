import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-ng-class',
  imports: [CommonModule],
  templateUrl: './ng-class.html',
  styleUrl: './ng-class.css',
  standalone: true,
})
export class NgClass {
  divBgColor : string = "grey";
  div2Color:string="silver"

  btnColor="btn btn-primary"
  changeColor(){
    this.btnColor = "btn btn-success"
  }
  
}
