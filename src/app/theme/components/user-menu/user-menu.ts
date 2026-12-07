import {Component} from '@angular/core';
import {RestApiService} from '../../../core/rest-api.service';
import {AuthService} from '../../../core/services/auth.service';

@Component({
  selector: 'app-user-menu',
  templateUrl: './user-menu.html',
  styleUrl: './user-menu.scss',
  standalone: false
})
export class UserMenu {
  profile: any;

  constructor(private restApiService: RestApiService,
              private authService: AuthService) {
  }

  logout() {
    this.authService.logout(this.restApiService);
  }
}
