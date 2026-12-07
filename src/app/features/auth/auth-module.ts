import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {AuthRoutingModule} from './auth-routing-module';
import {Auth} from './auth';
import {Login} from './login/login';
import {SharedModule} from '../../shared/shared-module';
import {Sso} from './sso/sso';

@NgModule({
  declarations: [
    Auth,
    Login,
    Sso,
  ],
    imports: [
        CommonModule,
        SharedModule,
        AuthRoutingModule,
    ]
})
export class AuthModule {
}
