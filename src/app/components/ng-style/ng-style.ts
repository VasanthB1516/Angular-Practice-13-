import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-ng-style',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ng-style.html',
  styleUrl: './ng-style.css',
})
export class NgStyle {
  bgColor: string = 'grey';
  textColor: string = 'white';
  width: string = '150px';
  height: string = '100px';
  fontSize: string = '20px';

  changeStyle() {
    this.bgColor = 'green';
    this.textColor = 'yellow';
    this.width = '250px';
    this.height = '150px';
    this.fontSize = '28px';
  }
}
