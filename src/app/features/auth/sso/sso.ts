import {Component, OnInit} from '@angular/core';
import {PureComponent} from '../../../pure-component';
import {ActivatedRoute, Router} from '@angular/router';
import {AuthService} from '../../../core/services/auth.service';
import {RestApiService} from '../../../core/rest-api.service';

@Component({
  selector: 'app-sso',
  templateUrl: './sso.html',
  styleUrl: './sso.scss',
  standalone: false,
})
export class Sso extends PureComponent implements OnInit {
  result: string | null = null;

  constructor(private router: Router,
              private route: ActivatedRoute,
              private authService: AuthService,
              private restApiService: RestApiService) {
    super();
  }

  ngOnInit(): void {
    if (this.authService.isAuthenticated()) {
      this.router.navigate(['/']);
    } else {
      this.route.queryParams.subscribe(params => {
        const error = params['error'];
        this.result = !!error ? error : 'خطای ناشناخته';
        /*switch (error) {
          case '1':
            this.result = 'کاربر مورد نظر یافت نشد.';
            break;
          default:
            this.result = 'خطای ناشناخته';
        }*/
      });
      /*this.restApiService.getSSOData().subscribe({
        next: b => {
          console.log(b);
          this.result = b;
        }
      });*/
    }
  }
}
