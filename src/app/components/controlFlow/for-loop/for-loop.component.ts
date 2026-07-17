import { Component } from '@angular/core';

@Component({
  selector: 'app-for-loop',
  standalone: true,
  imports: [],
  templateUrl: './for-loop.component.html',
  styleUrl: './for-loop.component.css'
})
export class ForLoopComponent {
  students = [
    { id: 101, name: 'Arun', marks: 92, attendance: 98 },
    { id: 102, name: 'Priya', marks: 76, attendance: 80},
    { id: 103, name: 'Kiran', marks: 58, attendance: 72 },
    { id: 104, name: 'Meena', marks: 84, attendance: 45 },
    {id: 105, name: 'Naruto', marks: 99, attendance: 95}
  ];
}
