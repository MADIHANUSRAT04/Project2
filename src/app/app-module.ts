import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Home } from './home/home';
import { Navbar } from './navbar/navbar';
import { Login } from './login/login';
import { Signup } from './signup/signup';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Auth } from './auth';
import { AuthGuard} from './auth-guard';

@NgModule({
  declarations: [
    App,
    Home,
    Navbar,
    Login,
    Signup
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [
    Auth,
    AuthGuard
   
  ],
  bootstrap: [App]
})
export class AppModule { }
