import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http'; // <-- 1. Importa esto

import { AppRoutingModule } from './app-routing-module';
import { AppComponent } from './app.ts'; // Revisa si tu archivo principal se llama app.ts

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule // <-- 2. Agrégalo aquí en los imports
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
