import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NgForComponent } from "./components/ng-for-component/ng-for-component";
import { NgClass } from "./components/ng-class/ng-class";
import { NgStyle } from "./components/ng-style/ng-style";
import { DashbaordComponent } from "./components/dashbaord/dashbaord.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NgForComponent, NgClass, NgStyle, DashbaordComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'app-18';
}
