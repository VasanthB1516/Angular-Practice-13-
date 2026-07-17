import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-my-first-component',
  imports: [CommonModule,FormsModule],
  templateUrl: './my-first-component.html',
  standalone: true,
  styleUrl: './my-first-component.css',
  
})
export class MyFirstComponent {
  appName = "Interpolation";
  userName = "Vasanth";
  imageURL = "https://media.springernature.com/lw703/springer-static/image/art%3A10.1038%2F528452a/MediaObjects/41586_2015_Article_BF528452a_Figg_HTML.jpg";
  showMessage(){
    alert("Button Clicked");
  };
  fullName : string = "vasi";
}
