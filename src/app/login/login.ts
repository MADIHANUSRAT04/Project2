import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { Auth } from '../auth';

@Component({
  selector: 'app-login',
  standalone:false,
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login implements OnInit {

  form!: FormGroup;
  loginError = false;
  loginSuccess = false;

  constructor(private fb: FormBuilder, private auth: Auth, private router: Router) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      email: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  login() {
    const saved = JSON.parse(localStorage.getItem('user') || '{}');

    if (saved.email === this.form.value.email &&
        saved.password === this.form.value.password) {

      this.loginError = false;
      this.loginSuccess = true;

      this.auth.login();
      setTimeout(() => {
        this.router.navigate(['/']);
      }, 1000);

    } else {
      this.loginError = true;
      this.loginSuccess = false;
    }
  }
}
