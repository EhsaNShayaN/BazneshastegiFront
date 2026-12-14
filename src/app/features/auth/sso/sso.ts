import {Component, OnInit} from '@angular/core';
import {PureComponent} from '../../../pure-component';
import {ActivatedRoute, Router} from '@angular/router';
import {AuthService} from '../../../core/services/auth.service';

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
              private authService: AuthService) {
    super();
  }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      const error = params['error'];
      const hasError: boolean = !!error;
      this.result = hasError ? error : 'خطای ناشناخته';
      if (!hasError) {
        this.authService.login();
        this.router.navigate(['/']);
      }
    });
  }
}
