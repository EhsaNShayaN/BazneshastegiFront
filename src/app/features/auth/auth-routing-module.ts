import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {Login} from './login/login';
import {Sso} from './sso/sso';

const routes: Routes = [
  {path: '', component: Login},
  {path: 'login', component: Login},
  {path: 'sso', component: Sso},
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AuthRoutingModule {
}
