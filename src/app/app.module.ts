import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import {FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AddlistComponent } from './addlistnour/addlist.component';
import { ListresComponent } from './listresnour/listres.component';
import { DetailsresComponent } from './detailsresnour/detailsres.component';
import { provideHttpClient } from '@angular/common/http';
import { NotfoundComponent } from './notfound/notfound.component';

@NgModule({
  declarations: [
    AppComponent,
    AddlistComponent,
    ListresComponent,
    DetailsresComponent,
    NotfoundComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
     ReactiveFormsModule,
     FormsModule,


  ],
   providers: [provideHttpClient(), provideClientHydration()],

  bootstrap: [AppComponent]
})
export class AppModule { }
