import { Component } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { NgModule } from '@angular/core';
// import { BrowserModule } from '@angular/platform-browser';
// import { BrowserAnimationsModule } from '@angular/platform-browser/animations';


import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatCardModule } from '@angular/material/card';
import { NgIf } from '@angular/common';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatSidenavModule,
    MatListModule,
    MatCardModule,NgIf],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'AbsSchool';
  email='info@AbsSchool.com';
sidenav: any;
isMenuOpen: any;
  constructor(private router:Router){}
  goabout(){
    this.router.navigate(['/about']);
  }
  gocontact(){
    this.router.navigate(['/contact']);
  }
  gohome(){
    this.router.navigate(['/home']);
  }
}
