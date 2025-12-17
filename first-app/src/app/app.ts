import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit {
  title = 'Code with Arya';
  constructor() {
    console.log('constructor');
  }

  ngOnInit(): void {
    console.log('ngoninit');
    // this.changeTitle();
  }

  changeTitle() {
    this.title = 'CODE WITH ARYA';
  }
}
