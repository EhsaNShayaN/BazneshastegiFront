import {Component, ElementRef, OnInit, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {mobileValidator} from '../../../core/utils/app-validators';
import {PureComponent} from '../../../pure-component';
import {RestApiService} from '../../../core/rest-api.service';
import {Router} from '@angular/router';
import {LoginForPortalResponse} from '../../../core/models/LoginForPortalResponse';
import {SubmitLoadingDirective} from '../../../core/directives/submit-loading.directive';
import {endpoint} from '../../../core/services/cookie-utils';
import {AppConfigService} from '../../../core/services/config.service';
import {AuthService} from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.html',
  styleUrl: './login.scss',
  standalone: false,
})
export class Login extends PureComponent implements OnInit {
  form: FormGroup;
  @ViewChild('btn') btn!: SubmitLoadingDirective;
  @ViewChild('ssoForm') ssoForm!: ElementRef<HTMLFormElement>;
  sso: boolean;
  ssoUrl = '';

  constructor(private restApiService: RestApiService,
              private router: Router,
              private fb: FormBuilder,
              private config0: AppConfigService,
              private authService: AuthService) {
    super();
    this.form = this.fb.group({
      nationalCode: [this.config0.production ? '' : '0045723702', Validators.compose([Validators.required, Validators.minLength(10), Validators.maxLength(10)])],
      cellPhone: [this.config0.production ? '' : '09121017503', Validators.compose([Validators.required, mobileValidator])],
    });
    this.ssoUrl = `${endpoint(this.config0.apiUrl)}sso/login`;
    this.sso = this.config0.loginBySSO;
  }

  ngOnInit(): void {
    console.log('isAuthenticated', this.authService.isAuthenticated());
    if (this.authService.isAuthenticated()) {
      this.router.navigate(['/']);
    }
  }

  startLoading() {
    this.btn.startLoading();
  }

  stopLoading() {
    this.btn.stopLoading();
  }

  onSubmit() {
    if (this.form.valid) {
      this.startLoading();
      const values = this.form.value;
      this.restApiService.loginForPortal(values.nationalCode, values.cellPhone)
        .subscribe((b: LoginForPortalResponse) => {
          if (b.isSuccess) {
            this.authService.login();
            window.location.href = '/';
          } else {
            this.stopLoading();
          }
        }, (err) => {
          this.stopLoading();
        });
    } else {
      this.form.markAllAsTouched();
      console.log(this.findInvalidControls(this.form));
    }
  }

  loginBySSO() {
    this.startLoading();
    this.ssoForm.nativeElement.submit();
  }
}
