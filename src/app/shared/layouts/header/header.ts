import {Component, ViewChild} from '@angular/core';
import {MatSidenav} from '@angular/material/sidenav';
import {AuthService} from '../../../core/services/auth.service';
import {RestApiService} from '../../../core/rest-api.service';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header {
  @ViewChild('sidenav') sidenav!: MatSidenav;

  constructor(public authService: AuthService,
              private restApiService: RestApiService) {
  }

  logout() {
    this.authService.logout(this.restApiService);
  }
}
