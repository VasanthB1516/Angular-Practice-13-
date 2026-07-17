import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-ng-if',
  standalone: true,
  imports: [CommonModule,FormsModule,],
  templateUrl: './ng-if.html',
  styleUrl: './ng-if.css',
})
export class NgIfComponent {
  divVisible : boolean=false;

  number1 : string ="";
  number2 : string="";
  hideDiv(){
    this.divVisible= false;
  }
  showDiv(){
    this.divVisible = true;
  }


}
